# Source Harmonics 0.5.0

## Release checks

The [native Windows build](https://github.com/tomislavrupic/FRACTAL-RECALL/actions/runs/51642657643) used the published source ZIP. Both Mac and Windows passed 97 DSP and 19 native tests, plus pluginval 1.0.4 strictness 5. The extracted Windows plug-in and standalone app have AMD64 PE headers. [Windows verification](windows-release-verification.json) · [SHA-256 digests and sizes](public-package-receipt.json)

The Apple Silicon package targets macOS 12+. The AU, VST3 and standalone app were signed with Developer ID, notarized by Apple and stapled. Signature and ticket checks passed after extraction. The extracted AU matched all 2,020 settings across the 20 programs of the local test AU and rendered identical stereo samples for every program on the test input. The local AU passed strict auval. Testing did not cover macOS 12 hardware or all DAWs.

## Site and media

The long audio demo layers original Sound recordings, edited clips and automated returns through the AU. The 7.5-second comparison switches to the unmodified Source Harmonics factory preset at 1.92 seconds. Waveforms use per-window measurements of those exact audio files. The two MP4 previews use the original AAC audio streams with compact video encodes and selectable English captions. The play buttons load the films on demand.

The published page played both audio excerpts and both videos in a real browser, one at a time. Both caption tracks loaded. The five interface tabs, arrow-key navigation, zoom dialog, Escape and plugin menu were checked. Local viewport checks from 320 to 1840 CSS pixels found no horizontal overflow. The native Source Harmonics screenshot is the initial interface view.
