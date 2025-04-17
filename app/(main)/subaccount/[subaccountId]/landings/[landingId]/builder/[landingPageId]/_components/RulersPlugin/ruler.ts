export interface RulerConfig {
  rulerHeight?: number;
  fontFamily?: string;
  fontSize?: string;
  strokeStyle?: string;
  fillStyle?: string;
  sides?: string[];
  cornerSides?: string[];
  lineWidth?: number;
  enableMouseTracking?: boolean;
  enableToolTip?: boolean;
  container: HTMLElement;
  canvas: HTMLIFrameElement;
  cornerIcon?: string;
}

interface RulerInstance {
  getLength: () => number;
  getThickness: () => number;
  getScale: () => number;
  setScale: (newScale: number) => number;
  dimension: number;
  orgPos: number;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  drawRuler: (length: number, thickness: number, scale?: number) => void;
  drawPoints: () => void;
  destroy: () => void;
  clearListeners?: () => void;
}

interface Guide {
  dimension: number;
  line: GuideLine;
}

interface GuideData {
  posX: number;
  posY: number;
  dimension: number;
}

interface Draggable {
  cv: () => HTMLIFrameElement; // Corrected from HTMLCanvasElement to match RulerConfig.canvas
  move: (xpos: number, ypos: number) => void;
  startMoving: (evt?: MouseEvent) => void;
  stopMoving: () => void;
}

interface GuideLine {
  setAsDraggable: Draggable;
  startDrag: (evt?: MouseEvent) => void;
  stopDrag: () => void;
  destroy: () => void;
  curScale: (val?: number) => number;
  assigned: (val?: boolean) => boolean;
  curPosDelta: (val?: number) => number;
  guideLine: HTMLElement;
  dimension: number;
  hide: () => void;
  show: () => void;
}

interface RulerApi {
  VERTICAL: number;
  HORIZONTAL: number;
  getPos: () => { x: number; y: number };
  setPos: (values: { x: number; y: number }) => void;
  setScroll: (values: { x: number; y: number }) => void;
  setScale: (newScale: number) => void;
  clearGuides: () => void;
  removeGuide: (id: string) => void;
  getGuides: () => GuideData[];
  setGuides: (guides: GuideData[]) => void;
  constructRulers: (options: RulerConfig) => void;
  toggleRulerVisibility: (val: boolean) => void;
  toggleGuideVisibility: (val: boolean) => void;
  destroy: () => void;
}

// Create an interface for corner elements with destroy method
interface CornerElement extends HTMLElement {
  destroy: () => void;
}

export const utils = {
  extend(target: Record<string, unknown>, ...sources: Record<string, unknown>[]): Record<string, unknown> {
    for (let i = 0; i < sources.length; i++) {
      for (const key in sources[i]) {
        if (sources[i].hasOwnProperty(key)) {
          target[key] = sources[i][key];
        }
      }
    }
    return target;
  },
  pixelize(val: number): string {
    return val + 'px';
  },
  prependChild(container: HTMLElement, element: HTMLElement): HTMLElement {
    return container.insertBefore(element, container.firstChild);
  },
  addClasss(element: HTMLElement, classNames: string | string[]): HTMLElement {
    if (!(classNames instanceof Array)) {
      classNames = [classNames];
    }
    classNames.forEach(function (name) {
      element.className += ' ' + name;
    });
    return element;
  },
  removeClasss(element: HTMLElement, classNames: string | string[]): HTMLElement {
    let curCalsss = element.className;
    if (!(classNames instanceof Array)) {
      classNames = [classNames];
    }
    classNames.forEach(function (name) {
      curCalsss = curCalsss.replace(name, '');
    });
    element.className = curCalsss.trim();
    return element;
  },
};

export default class Ruler {
  api: RulerApi;
  utils = utils;
  canvasPointerEvents: string;
  options: RulerConfig;

  constructor(options: RulerConfig = {} as RulerConfig) {
    this.options = options;
    this.canvasPointerEvents = options.canvas.style.pointerEvents;
    this.api = this.builder();
    this.api.constructRulers(options);
  }

  private builder(): RulerApi {
    const VERTICAL = 1;
    const HORIZONTAL = 2;
    let CUR_DELTA_X = 0;
    let CUR_DELTA_Y = 0;
    let SCROLL_X = 0;
    let SCROLL_Y = 0;
    let CUR_SCALE = 1;

    let options: RulerConfig;
    const rulerz: { [key: string]: RulerInstance } = {};
    const guides: Guide[] = [];
    const theRulerDOM = document.createElement('div');
    const corners: HTMLElement[] = [];
    const defaultOptions: Partial<RulerConfig> = {
      rulerHeight: 15,
      fontFamily: 'arial',
      fontSize: '8px',
      strokeStyle: 'gray',
      sides: ['top', 'left'],
      cornerSides: ['TL'],
      lineWidth: 1,
      enableMouseTracking: true,
      enableToolTip: true,
    };

    const rotateRuler = (curRuler: RulerInstance, angle: number) => {
      const rotation = `rotate(${angle}deg)`;
      const origin = `${this.utils.pixelize(Math.abs(parseInt(curRuler.canvas.style.left)))} 100%`;
      curRuler.canvas.style.transform = rotation;
      curRuler.canvas.style.transformOrigin = origin;
    };

    const positionRuler = (curRuler: RulerInstance, alignment: string) => {
      curRuler.canvas.style.left = this.utils.pixelize(-((curRuler.canvas.width / 2) - curRuler.canvas.height));
      switch (alignment) {
        case 'top':
          curRuler.orgPos = parseInt(curRuler.canvas.style.left);
          break;
        case 'left':
          curRuler.canvas.style.top = this.utils.pixelize(-curRuler.canvas.height - 1);
          curRuler.orgPos = parseInt(curRuler.canvas.style.top);
          rotateRuler(curRuler, 90);
          break;
      }
    };

    const attachListeners = (container: HTMLElement, curRul: RulerInstance) => {
      const mousedown = function (e: MouseEvent) {
        constructGuide(curRul.dimension, e.clientX, e.clientY, e);
      };
      curRul.canvas.addEventListener('mousedown', mousedown);
      const clearListenersFunc = function () {
        curRul.canvas.removeEventListener('mousedown', mousedown);
      };
      curRul.clearListeners = clearListenersFunc;
    };

    const constructGuide = (
      dimension: number,
      x: number,
      y: number,
      e: MouseEvent | null,
      isSet: boolean = false
    ) => {
      let guideIndex: number;
      const moveCB = function (line: GuideLine, x: number, y: number) {
        const coor = line.dimension === VERTICAL ? x : y;
        if (!line.assigned()) {
          if (coor > options.rulerHeight!) {
            line.assigned(true);
          }
          return;
        }
        if (coor < options.rulerHeight!) {
          guides.some(function (guideLine, index) {
            if (guideLine.line === line) {
              guideIndex = index;
              return true;
            }
            return false;
          });
          line.destroy();
          guides.splice(guideIndex!, 1);
        }
      };

      const guide = document.createElement('div');
      const guideStyle = dimension === VERTICAL ? 'rul_lineVer' : 'rul_lineHor';
      const curDelta = dimension === VERTICAL ? CUR_DELTA_X : CUR_DELTA_Y;
      guide.title = 'Double click to delete';
      guide.dataset.id = guides.length.toString();
      this.utils.addClasss(guide, ['rul_line', guideStyle]);
      theRulerDOM.appendChild(guide);
      if (dimension === VERTICAL) {
        guide.style.left = this.utils.pixelize(x - options.container.getBoundingClientRect().left);
        if (isSet) guide.style.left = this.utils.pixelize(Math.round(x / CUR_SCALE + options.rulerHeight! - SCROLL_X));
      } else {
        guide.style.top = this.utils.pixelize(y - options.container.getBoundingClientRect().top);
        if (isSet) guide.style.top = this.utils.pixelize(Math.round(y / CUR_SCALE + options.rulerHeight! - SCROLL_Y));
      }
      guides.push({
        dimension: dimension,
        line: this.guideLine(guide, options.container.querySelector('.rul_wrapper')!, dimension, options, curDelta, moveCB, e, CUR_SCALE),
      });
    };

    const constructRuler = (container: HTMLElement, alignment: string) => {
      const dimension = alignment === 'left' || alignment === 'right' ? VERTICAL : HORIZONTAL;
      const rulerStyle = dimension === VERTICAL ? 'rul_ruler_Vertical' : 'rul_ruler_Horizontal';
      const element = document.createElement('canvas');
      this.utils.addClasss(element, ['rul_ruler', rulerStyle, 'rul_align_' + alignment]);
      const canvas = container.appendChild(element) as HTMLCanvasElement;
      rulerz[alignment] = this.rulerConstructor(canvas, options, dimension);
      rulerz[alignment].drawRuler(container.offsetWidth, options.rulerHeight!);
      positionRuler(rulerz[alignment], alignment);
      attachListeners(container, rulerz[alignment]);
    };

    const constructCorner = (() => {
      const cornerDraw = (container: HTMLElement, side: string) => {
        const corner = document.createElement('div');
        const cornerStyle = 'rul_corner' + side.toUpperCase();
        corner.title = 'Clear Guide lines';
        this.utils.addClasss(corner, ['rul_corner', cornerStyle]);
        corner.style.width = this.utils.pixelize(options.rulerHeight! + 1);
        corner.style.height = this.utils.pixelize(options.rulerHeight!);
        corner.style.lineHeight = this.utils.pixelize(options.rulerHeight!);
        corner.innerHTML = options.cornerIcon || '';
        return container.appendChild(corner);
      };

      function mousedown(e: MouseEvent) {
        e.stopPropagation();
        clearGuides();
      }

      return function (container: HTMLElement, cornerSides: string[]) {
        cornerSides.forEach(function (side) {
          const corner = cornerDraw(container, side);
          corner.addEventListener('mousedown', mousedown);
          (corner as unknown as CornerElement).destroy = function () {
            corner.removeEventListener('mousedown', mousedown);
            corner.parentNode?.removeChild(corner);
          };
          corners.push(corner);
        });
      };
    })();

    // Event parameter intentionally omitted as it's not needed
    const mouseup = () => {
      guides.forEach(function (guide) {
        guide.line.stopDrag();
      });
    };

    const constructRulers = (curOptions: RulerConfig) => {
      this.utils.addClasss(theRulerDOM, 'rul_wrapper');
      options = Object.assign({}, defaultOptions, curOptions) as RulerConfig;
      options.container.appendChild(theRulerDOM);
      options.sides!.forEach(function (side) {
        constructRuler(theRulerDOM, side);
      });
      constructCorner(theRulerDOM, options.cornerSides!);
      options.container.addEventListener('mouseup', mouseup);
    };

    const forEachRuler = (cb: (rul: RulerInstance, index: number) => void) => {
      let index = 0;
      for (const rul in rulerz) {
        if (rulerz.hasOwnProperty(rul)) {
          cb(rulerz[rul], index++);
        }
      }
    };

    const getPos = () => {
      return { x: CUR_DELTA_X, y: CUR_DELTA_Y };
    };

    const setPos = (values: { x: number; y: number }) => {
      let orgX: number, orgY: number, deltaX = 0, deltaY = 0;
      forEachRuler((curRul) => {
        if (curRul.dimension === VERTICAL) {
          orgY = parseInt(curRul.canvas.style.top);
          curRul.canvas.style.top = this.utils.pixelize(curRul.orgPos + values.y);
          deltaY = orgY - parseInt(curRul.canvas.style.top);
        } else {
          orgX = parseInt(curRul.canvas.style.left);
          curRul.canvas.style.left = this.utils.pixelize(curRul.orgPos + values.x);
          deltaX = orgX - parseInt(curRul.canvas.style.left);
        }
      });
      guides.forEach((guide) => {
        if (guide.dimension === HORIZONTAL) {
          guide.line.guideLine.style.top = this.utils.pixelize(parseInt(guide.line.guideLine.style.top) - deltaY);
          guide.line.curPosDelta(values.y);
        } else {
          guide.line.guideLine.style.left = this.utils.pixelize(parseInt(guide.line.guideLine.style.left) - deltaX);
          guide.line.curPosDelta(values.x);
        }
      });
      CUR_DELTA_X = values.x;
      CUR_DELTA_Y = values.y;
    };

    const setScroll = (values: { x: number; y: number }) => {
      SCROLL_X = values.x;
      SCROLL_Y = values.y;
    };

    const setScale = (newScale: number) => {
      let curPos: number, orgDelta: number, curScaleFac: number;
      forEachRuler(function (rul) {
        rul.context.clearRect(0, 0, rul.canvas.width, rul.canvas.height);
        rul.context.beginPath();
        rul.setScale(newScale);
        rul.context.stroke();
        CUR_SCALE = newScale;
      });
      guides.forEach((guide) => {
        if (guide.dimension === HORIZONTAL) {
          curPos = parseInt(guide.line.guideLine.style.top);
          orgDelta = options.rulerHeight! + 1;
          curScaleFac = newScale / guide.line.curScale();
          guide.line.guideLine.style.top = this.utils.pixelize(((curPos - orgDelta - CUR_DELTA_Y) / curScaleFac) + orgDelta + CUR_DELTA_Y);
          guide.line.curScale(newScale);
        } else {
          curPos = parseInt(guide.line.guideLine.style.left);
          orgDelta = options.rulerHeight! + 1;
          curScaleFac = newScale / guide.line.curScale();
          guide.line.guideLine.style.left = this.utils.pixelize(((curPos - orgDelta - CUR_DELTA_X) / curScaleFac) + orgDelta + CUR_DELTA_X);
          guide.line.curScale(newScale);
        }
      });
    };

    const clearGuides = () => {
      guides.forEach(function (guide) {
        guide.line.destroy();
      });
      guides.length = 0;
    };

    const removeGuide = (id: string) => {
      const index = parseInt(id);
      const last = guides.length - 1;
      [guides[index], guides[last]] = [guides[last], guides[index]];
      guides.pop();
    };

    const toggleGuideVisibility = (val: boolean) => {
      const func = val ? 'show' : 'hide';
      guides.forEach(function (guide) {
        guide.line[func]();
      });
    };

    const toggleRulerVisibility = (val: boolean) => {
      const state = val ? 'block' : 'none';
      theRulerDOM.style.display = state;
      const trackers = options.container.querySelectorAll('.rul_tracker');
      trackers.forEach((tracker) => ((tracker as HTMLElement).style.display = state));
    };

    const getGuides = (): GuideData[] => {
      return guides.map(function (guide) {
        return {
          posX: Math.round((parseInt(guide.line.guideLine.style.left) - options.rulerHeight! + SCROLL_X) * CUR_SCALE),
          posY: Math.round((parseInt(guide.line.guideLine.style.top) - options.rulerHeight! + SCROLL_Y) * CUR_SCALE),
          dimension: guide.dimension,
        };
      });
    };

    const setGuides = (_guides: GuideData[]) => {
      if (!_guides || !_guides.length) return;
      _guides.forEach(function (guide) {
        constructGuide(guide.dimension, guide.posX, guide.posY, null, true);
      });
    };

    const destroy = () => {
      clearGuides();
      forEachRuler(function (ruler) {
        ruler.destroy();
      });
      corners.forEach(function (corner) {
        (corner as unknown as CornerElement).destroy();
      });
      options.container.removeEventListener('mouseup', mouseup);
      theRulerDOM.parentNode?.removeChild(theRulerDOM);
    };

    return {
      VERTICAL,
      HORIZONTAL,
      getPos,
      setPos,
      setScroll,
      setScale,
      clearGuides,
      removeGuide,
      getGuides,
      setGuides,
      constructRulers,
      toggleRulerVisibility,
      toggleGuideVisibility,
      destroy,
    };
  }

  private rulerConstructor(_canvas: HTMLCanvasElement, options: RulerConfig, rulDimension: number): RulerInstance {
    const canvas = _canvas;
    const context = canvas.getContext('2d')!;
    let rulThickness = 0;
    let rulLength = 0;
    let rulScale = 1;
    const dimension = rulDimension || 2;
    const orgPos = 0;
    const tracker = document.createElement('div');
    let clearListenersFunc: (() => void) | undefined;

    const getLength = () => rulLength;
    const getThickness = () => rulThickness;
    const getScale = () => rulScale;

    const setScale = (newScale: number) => {
      rulScale = newScale;
      drawPoints();
      return rulScale;
    };

    const drawRuler = (_rulerLength: number, _rulerThickness: number, _rulerScale?: number) => {
      rulLength = canvas.width = _rulerLength * 4;
      rulThickness = canvas.height = _rulerThickness;
      rulScale = _rulerScale || rulScale;
      context.strokeStyle = options.strokeStyle!;
      context.fillStyle = options.fillStyle!;
      context.font = `${options.fontSize} ${options.fontFamily}`;
      context.lineWidth = options.lineWidth!;
      context.beginPath();
      drawPoints();
      context.stroke();
    };

    const drawPoints = () => {
      let pointLength = 0;
      let label = '';
      let delta = 0;
      let draw = false;
      const lineLengthMax = 0;
      const lineLengthMed = rulThickness / 2;
      const lineLengthMin = rulThickness / 2;

      for (let pos = 0; pos <= rulLength; pos += 1) {
        delta = (rulLength / 2) - pos;
        draw = false;
        label = '';
        if (delta % 50 === 0) {
          pointLength = lineLengthMax;
          label = Math.round(Math.abs(delta) * rulScale).toString();
          draw = true;
        } else if (delta % 25 === 0) {
          pointLength = lineLengthMed;
          draw = true;
        } else if (delta % 5 === 0) {
          pointLength = lineLengthMin;
          draw = true;
        }
        if (draw) {
          context.moveTo(pos + 0.5, rulThickness + 0.5);
          context.lineTo(pos + 0.5, pointLength + 0.5);
          context.fillText(label, pos + 1.5, rulThickness / 2 + 1);
        }
      }
    };

    const mousemove = (e: MouseEvent) => {
      let x = e.clientX;
      let y = e.clientY;
      if (e.target instanceof HTMLIFrameElement) {
        const zoom = getScale() ** -1;
        x = x * zoom + e.target.getBoundingClientRect().left;
        y = y * zoom + e.target.getBoundingClientRect().top;
      }
      if (dimension === 2) {
        tracker.style.left = this.utils.pixelize(x - options.container.getBoundingClientRect().left);
      } else {
        tracker.style.top = this.utils.pixelize(y - options.container.getBoundingClientRect().top);
      }
    };

    const destroy = () => {
      options.container.removeEventListener('mousemove', mousemove);
      tracker.parentNode?.removeChild(tracker);
      if (clearListenersFunc) {
        clearListenersFunc();
      }
    };

    const initTracker = () => {
      options.container.appendChild(tracker);
      this.utils.addClasss(tracker, 'rul_tracker');
      const height = this.utils.pixelize(options.rulerHeight!);
      if (dimension === 2) {
        tracker.style.height = height;
      } else {
        tracker.style.width = height;
      }
      options.container.addEventListener('mousemove', mousemove);
    };

    if (options.enableMouseTracking) {
      initTracker();
    }

    return {
      getLength,
      getThickness,
      getScale,
      setScale,
      dimension,
      orgPos,
      canvas,
      context,
      drawRuler,
      drawPoints,
      destroy,
      clearListeners: clearListenersFunc,
    };
  }

  private guideLine(
    line: HTMLElement,
    _dragContainer: HTMLElement,
    lineDimension: number,
    options: RulerConfig,
    curDelta: number,
    movecb: (line: GuideLine, x: number, y: number) => void,
    event: MouseEvent | null,
    scale: number
  ): GuideLine {
    const guideLine = line;
    let _curScale = scale || 1;
    let _assigned = false;
    let _curPosDelta = curDelta || 0;
    const dragContainer = _dragContainer;
    const dimension = lineDimension || 2;
    const moveCB = movecb || function () {};
    const self: GuideLine = {} as GuideLine;

    const curPosDelta = (val?: number) => {
      if (typeof val === 'undefined') return _curPosDelta;
      return (_curPosDelta = val);
    };

    const assigned = (val?: boolean) => {
      if (typeof val === 'undefined') return _assigned;
      return (_assigned = val);
    };

    const curScale = (val?: number) => {
      if (typeof val === 'undefined') return _curScale;
      return (_curScale = val);
    };

    const draggable = (() => {
      return {
        cv: () => this.options.canvas,
        move: (xpos: number, ypos: number) => {
          guideLine.style.left = this.utils.pixelize(xpos);
          guideLine.style.top = this.utils.pixelize(ypos);
          updateToolTip(xpos, ypos);
          moveCB(self, xpos, ypos);
        },
        startMoving: (evt?: MouseEvent) => {
          draggable.cv().style.pointerEvents = 'none';
          this.utils.addClasss(guideLine, ['rul_line_dragged']);
          // evt = evt || (window.event as MouseEvent);
          // const posX = evt ? evt.clientX : 0;
          // const posY = evt ? evt.clientY : 0;
          const posX = evt?.clientX || 0;
          const posY = evt?.clientY || 0;
          const divTop = parseInt(guideLine.style.top || '0');
          const divLeft = parseInt(guideLine.style.left || '0');
          const eWi = guideLine.offsetWidth;
          const eHe = guideLine.offsetHeight;
          const cWi = dragContainer.offsetWidth;
          const cHe = dragContainer.offsetHeight;
          const cursor = dimension === 2 ? 'ns-resize' : 'ew-resize';

          options.container.style.cursor = cursor;
          guideLine.style.cursor = cursor;
          const diffX = posX - divLeft;
          const diffY = posY - divTop;

          document.onmousemove = function moving(evt) {
            // evt = evt || (window.event as MouseEvent);
            // const posX = evt.clientX;
            // const posY = evt.clientY;
            const posX = evt?.clientX || 0;
            const posY = evt?.clientY || 0;
            let aX = posX - diffX;
            let aY = posY - diffY;

            if (aX < 0) aX = 0;
            if (aY < 0) aY = 0;
            if (aX + eWi > cWi) aX = cWi - eWi;
            if (aY + eHe > cHe) aY = cHe - eHe;

            draggable.move(aX, aY);
          };
          showToolTip();
        },
        stopMoving: () => {
          draggable.cv().style.pointerEvents = this.canvasPointerEvents;
          options.container.style.cursor = '';
          guideLine.style.cursor = '';
          document.onmousemove = null;
          hideToolTip();
          this.utils.removeClasss(guideLine, ['rul_line_dragged']);
        },
      };
    })();

    const showToolTip = () => {
      if (!options.enableToolTip) return;
      this.utils.addClasss(guideLine, 'rul_tooltip');
    };
    const updateToolTip = (x: number, y: number) => {
      if (dimension === 2) {
        guideLine.dataset.tip = Math.round((y - options.rulerHeight! - 1 - _curPosDelta) * _curScale) + 'px';
      } else {
        guideLine.dataset.tip = Math.round((x - options.rulerHeight! - 1 - _curPosDelta) * _curScale) + 'px';
      }
    };

    const hideToolTip = () => {
      this.utils.removeClasss(guideLine, 'rul_tooltip');
    };

    const destroy = () => {
      draggable.stopMoving();
      guideLine.removeEventListener('mousedown', mousedown);
      guideLine.removeEventListener('mouseup', mouseup);
      guideLine.removeEventListener('dblclick', dblclick);
      guideLine.parentNode?.removeChild(guideLine);
    };

    const hide = () => {
      guideLine.style.display = 'none';
    };

    const show = () => {
      guideLine.style.display = 'block';
    };

    const mousedown = (e: MouseEvent) => {
      e.stopPropagation();
      draggable.startMoving(e);
    };

    const mouseup = (e: MouseEvent) => {
      e.stopPropagation(); // Use e to stop propagation
      draggable.stopMoving();
    };

    const dblclick = (e: MouseEvent) => {
      e.stopPropagation();
      destroy();
      this.api.removeGuide(guideLine.dataset.id!);
    };

    guideLine.addEventListener('mousedown', mousedown);
    guideLine.addEventListener('mouseup', mouseup);
    guideLine.addEventListener('dblclick', dblclick);
    if (event) draggable.startMoving(event);

    Object.assign(self, {
      setAsDraggable: draggable,
      startDrag: draggable.startMoving,
      stopDrag: draggable.stopMoving,
      destroy,
      curScale,
      assigned,
      curPosDelta,
      guideLine,
      dimension,
      hide,
      show,
    });

    return self;
  }
}