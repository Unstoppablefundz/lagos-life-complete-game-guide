'use client'

import Script from 'next/script'

const VOICEFLOW_PROJECT_ID = '6b2ed25617f842c1174c0773'
const VOICEFLOW_BUNDLE = 'https://cdn.voiceflow.com/widget-next/bundle.mjs'

/**
 * Loads the official Voiceflow chat widget once for the whole site.
 * Mounted in the root layout so client-side navigation keeps a single instance.
 */
export function VoiceflowChat() {
  return (
    <Script id="voiceflow-chat-loader" strategy="afterInteractive">
      {`
        (function (d, t) {
          if (window.__lagosLifeVoiceflowLoaded) return;
          window.__lagosLifeVoiceflowLoaded = true;

          function loadVoiceflowChat() {
            if (!window.voiceflow || !window.voiceflow.chat) return;
            var config = {
              verify: { projectID: '${VOICEFLOW_PROJECT_ID}' },
              url: 'https://general-runtime.voiceflow.com',
              voice: {
                url: 'https://runtime-api.voiceflow.com'
              }
            };
            /* On phones and tablets use the compact icon launcher so the wider
               label pill can never sit on top of navigation or buttons. */
            if (window.matchMedia && window.matchMedia('(max-width: 1023px)').matches) {
              config.assistant = { launcher: { type: 'icon' } };
            }
            window.voiceflow.chat.load(config);
          }

          if (window.voiceflow && window.voiceflow.chat) {
            loadVoiceflowChat();
            return;
          }

          var v = d.createElement(t), s = d.getElementsByTagName(t)[0];
          v.onload = loadVoiceflowChat;
          v.src = '${VOICEFLOW_BUNDLE}';
          v.type = 'text/javascript';
          s.parentNode.insertBefore(v, s);
        })(document, 'script');
      `}
    </Script>
  )
}
