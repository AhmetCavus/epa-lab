# Design

Reuse the approved OAuth shield artwork for a featured Code Flow card, with a quieter secondary grid for the four local lessons. The Code Flow primary button enters the existing workspace in explicit simulation mode. The adjacent secondary button selects the existing live entry when enabled. Static builds show its disabled state with an explanation.

Map theme colors to action prominence and outcomes. Primary marks the main action, secondary marks an alternate action, and ternary marks neutral teaching context. Positive and negative supplement text and icons for success and rejection. Keep the original navy as the default and use tuned colors for the light palette.

In Explore, preserve the persistent latest-event announcement. Highlight the active actors in the overview alongside the step controls. Place a compact diagram above the recap narrative with two participants and a directed signal for a message, or one participant for a local check. Use the latest revealed event even when an older event is selected. Reset returns to the idle hint.

The neutral protocol-flow UI owns participant lookup and diagram geometry. In the full diagram the SVG uses CSS pixel coordinates and rounded corners. The arrow connects actual lane centers. It has a stable base and a finite highlight that travels in the same direction on step selection and when playback begins. Actor-local events retain their arrowless presentation. Styles handle entry, state, focus and interaction transitions. Reduced motion presents steady arrows and text while leaving manual controls available.

Verification covers entry destinations, directional alignment, message versus local state, reset, playback, reduced motion, both locales and themes, and public SPA-only release.
