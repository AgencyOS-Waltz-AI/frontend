type Alignment = 'left' | 'center' | 'right';

export const createTooltip = (
    svgContent: string,
    tooltipTitle: string,
    alignment: Alignment = 'left',
    tooltipContent?: string
  ): string => {
    let tooltipClass = '';
    let arrowClass = '';
  
    switch (alignment) {
      case 'center':
        tooltipClass = 'left-1/2 -translate-x-1/2';
        arrowClass = 'left-1/2 -translate-x-1/2';
        break;
      case 'right':
        tooltipClass = 'right-0';
        arrowClass = 'right-[18px]';
        break;
      case 'left':
      default:
        tooltipClass = 'left-0';
        arrowClass = 'left-[18px]';
        break;
    }
  
    return `
      <div class="relative group">
        ${svgContent}
        <div class="absolute top-[36px] ${tooltipClass} hidden group-hover:block bg-white p-4 rounded-xl shadow-lg z-[10000] min-w-[140px] text-center whitespace-nowrap">
          <div class="absolute -top-1.5 ${arrowClass} w-3 h-3 bg-white rotate-45 shadow-t-lg"></div>
          <div class="relative bg-white rounded-xl">
            <div class="text-[16px] font-semibold text-[#1a1a1a]">${tooltipTitle}</div>
            ${tooltipContent ? `
              <div class="h-[1px] bg-[#e5e5e5] my-2"></div>
              <div class="text-[14px] text-[#666]">${tooltipContent}</div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  };