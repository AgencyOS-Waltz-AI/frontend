import type { Plugin } from 'grapesjs'

interface VideoPluginOptions {
  category?: string
  select?: boolean
  stylePrefix?: string
  addBasicStyle?: boolean
  defaultProvider?: 'youtube' | 'vimeo' | 'local'
  defaultVideoUrl?: string
}

export const registerVideoBlock: Plugin<VideoPluginOptions> = (editor, opts = {}) => {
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

  const bm = editor.BlockManager

  const block = {
    id: 'video',
    label: 'Video',
    media: `
      <svg viewBox="0 0 24 24">
        <path fill="currentColor" d="M10,15L15.19,12L10,9V15M21.56,7.17C21.69,7.64 21.78,8.27 21.84,9.07C21.91,9.87 21.94,10.56 21.94,11.16L22,12C22,14.19 21.84,15.8 21.56,16.83C21.31,17.73 20.73,18.31 19.83,18.56C19.36,18.69 18.5,18.78 17.18,18.84C15.88,18.91 14.69,18.94 13.59,18.94L12,19C7.81,19 5.2,18.84 4.17,18.56C3.27,18.31 2.69,17.73 2.44,16.83C2.31,16.36 2.22,15.73 2.16,14.93C2.09,14.13 2.06,13.44 2.06,12.84L2,12C2,9.81 2.16,8.2 2.44,7.17C2.69,6.27 3.27,5.69 4.17,5.44C4.64,5.31 5.5,5.22 6.82,5.16C8.12,5.09 9.31,5.06 10.41,5.06L12,5C16.19,5 18.8,5.16 19.83,5.44C20.73,5.69 21.31,6.27 21.56,7.17Z" />
      </svg>
    `,
    content: {
      type: 'video',
      attributes: {
        'data-gjs-type': 'video',
        'data-gjs-custom-type': 'video',
        'data-is-section': 'true',
        'data-section-name': 'Video Section',
        'data-section-description': 'Embedded video content section',
        'data-section-type': 'video',
        'data-block-id': 'video',
        tagName: 'Video Section'
      }
    },
    category: 'Basic',
    select: true
  }

  bm.add('video', block)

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