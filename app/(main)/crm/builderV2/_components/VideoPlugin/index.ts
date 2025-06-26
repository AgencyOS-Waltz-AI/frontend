import type { Plugin } from 'grapesjs'
import videoBlock from './blocks'

export interface VideoPluginOptions {
  category?: string
  select?: boolean
  stylePrefix?: string
  addBasicStyle?: boolean
  defaultProvider?: 'youtube' | 'vimeo' | 'local'
  defaultVideoUrl?: string
}

const plugin: Plugin<VideoPluginOptions> = (editor, opts = {}) => {
  const options: Required<VideoPluginOptions> = {
    category: 'Basic',
    select: true,
    stylePrefix: 'video-',
    addBasicStyle: true,
    defaultProvider: 'youtube',
    defaultVideoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    ...opts
  }

  const clsWrapper = `${options.stylePrefix}wrapper`
  const clsFrame = `${options.stylePrefix}frame`

  // Add video component type
  editor.DomComponents.addType('video', {
    isComponent: (el: HTMLElement) =>
      el.tagName === 'DIV' && el.classList.contains(clsWrapper),
    model: {
      defaults: {
        name: 'Video',
        tagName: 'div',
        draggable: true,
        droppable: false,
        resizable: true,
        style: {
          width: '615px',
          height: '346px'
        },
        attributes: {
          class: clsWrapper,
          'data-gjs-type': 'video',
          'data-gjs-custom-type': 'video',
          'data-is-section': 'true',
          'data-section-name': 'Video Section',
          'data-section-description': 'Embedded video content section',
          'data-section-type': 'video',
          'data-block-id': 'video',
          tagName: 'Video Section'
        },
        traits: [
          {
            type: 'select',
            name: 'provider',
            label: 'Provider',
            options: [
              { id: 'youtube', name: 'YouTube' },
              { id: 'vimeo', name: 'Vimeo' },
              { id: 'local', name: 'Local' }
            ],
            default: options.defaultProvider
          },
          {
            type: 'text',
            name: 'videoUrl',
            label: 'Video URL',
            placeholder: 'e.g. https://www.youtube.com/watch?v=...',
            default: options.defaultVideoUrl
          },
          {
            type: 'checkbox',
            name: 'autoplay',
            label: 'Autoplay'
          },
          {
            type: 'checkbox',
            name: 'loop',
            label: 'Loop'
          },
          {
            type: 'checkbox',
            name: 'controls',
            label: 'Controls',
            default: true
          },
          {
            type: 'checkbox',
            name: 'muted',
            label: 'Muted'
          }
        ],
        'script-props': [
          'videoUrl',
          'provider',
          'autoplay',
          'loop',
          'controls',
          'muted'
        ]
      },

      init() {
        this.on(
          'change:attributes:videoUrl change:attributes:provider',
          this.updateVideo
        )
        this.on(
          'change:attributes:autoplay change:attributes:loop change:attributes:controls change:attributes:muted',
          this.updateVideo
        )
      },

      updateVideo() {
        const attrs = this.get('attributes') ?? {}
        const videoUrl = attrs?.videoUrl || options.defaultVideoUrl
        const provider = attrs?.provider || options.defaultProvider
        const autoplay = attrs?.autoplay ?? false
        const loop = attrs?.loop ?? false
        const controls = attrs?.controls ?? true
        const muted = attrs?.muted ?? false

        this.set('videoUrl', videoUrl)
        this.set('provider', provider)
        this.set('autoplay', autoplay)
        this.set('loop', loop)
        this.set('controls', controls)
        this.set('muted', muted)
      },

      toHTML() {
        const attrs = this.getAttributes()
        const videoProps = {
          videoUrl: this.get('videoUrl'),
          provider: this.get('provider'),
          autoplay: this.get('autoplay'),
          loop: this.get('loop'),
          controls: this.get('controls'),
          muted: this.get('muted')
        }

        return `<div ${Object.entries(attrs)
          .map(([key, value]) => `${key}="${value}"`)
          .join(' ')}
          data-video-props='${JSON.stringify(videoProps)}'>
          ${this.get('content')}
        </div>`
      },

      getScriptString() {
        return `
          try {
            const wrapper = this;
            const props = ${JSON.stringify(this.get('script-props'))};
            const videoUrl = props.videoUrl;
            const provider = props.provider;
            const autoplay = props.autoplay ? 1 : 0;
            const loop = props.loop ? 1 : 0;
            const controls = props.controls ? 1 : 0;
            const muted = props.muted ? 1 : 0;

            let embedUrl = '';
            let iframe = wrapper.querySelector('iframe');
            let video = wrapper.querySelector('video');

            if (video && provider !== 'local') {
              video.remove();
              video = null;
            }

            if (iframe && provider === 'local') {
              iframe.remove();
              iframe = null;
            }

            if (!iframe && provider !== 'local') {
              iframe = document.createElement('iframe');
              iframe.className = '${clsFrame}';
              wrapper.appendChild(iframe);
            }

            if (provider === 'youtube') {
              const videoId = videoUrl.match(/(?:youtube\\.com\\/(?:[^/]+\\/.+\\/|(?:v|e(?:mbed)?\\/|.*[?&]v=)|youtu\\.be\\/)([^"&?/\\s]{11})/)?.[1];
              if (videoId) {
                embedUrl = \`https://www.youtube.com/embed/\${videoId}?autoplay=\${autoplay}&loop=\${loop}&controls=\${controls}&mute=\${muted}&playlist=\${loop ? videoId : ''}\`;
              }
            } else if (provider === 'vimeo') {
              const videoId = videoUrl.match(/vimeo\\.com\\/(?:.*#|.*\\/videos\\/)?([0-9]+)/)?.[1];
              if (videoId) {
                embedUrl = \`https://player.vimeo.com/video/\${videoId}?autoplay=\${autoplay}&loop=\${loop}&muted=\${muted}\`;
              }
            } else if (provider === 'local' && videoUrl) {
              if (!video) {
                video = document.createElement('video');
                video.className = '${clsFrame}';
                wrapper.appendChild(video);
              }
              video.src = videoUrl;
              video.autoplay = !!autoplay;
              video.loop = !!loop;
              video.controls = !!controls;
              video.muted = !!muted;
              return;
            }

            if (embedUrl && iframe) {
              iframe.src = embedUrl;
              iframe.setAttribute('frameborder', '0');
              iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
              iframe.setAttribute('allowfullscreen', 'true');
            }
          } catch (error) {
            console.error('Video component error:', error);
          }
        `
      }
    }
  })

  // Add blocks
  videoBlock(editor, {
    category: options.category,
    select: options.select
  })

  // Add styles if enabled
  if (options.addBasicStyle) {
    editor.Css.addRules(`
      .${clsWrapper} {
        position: relative;
        overflow: hidden;
      }
      .${clsFrame} {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: none;
      }
    `)
  }

  // Make classes private
  const makePrivate = (className: string) => {
    const selector = editor.SelectorManager.get(className)
    if (selector) {
      selector.set('private', true)
    }
  }

  // Set classes as private immediately
  makePrivate(clsWrapper)
  makePrivate(clsFrame)

  // Also handle future additions
  editor.on('selector:add', selector => {
    const fullName = selector.getFullName()
    if ([`.${clsWrapper}`, `.${clsFrame}`].includes(fullName)) {
      selector.set('private', true)
    }
  })
}

export default plugin
