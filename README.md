# FRACTAL RECALL · Source Harmonics

A free stereo delay by Pixel Records. Choose four vowels and let each repeat take the next one. Or freeze an echo and play the choir on the vowel pad.

[Listen to the two demos](https://tomislavrupic.github.io/FRACTAL-RECALL/#listen) · [Watch the videos](https://tomislavrupic.github.io/FRACTAL-RECALL/#watch) · [Get the plugin](https://tomislavrupic.github.io/FRACTAL-RECALL/#download) · [Release notes and checksums](https://github.com/tomislavrupic/FRACTAL-RECALL/releases/tag/v0.5.0)

![Direct to Source. No gurus required.](site/assets/source-harmonics.png)

## Downloads

- [Mac 0.5.0](https://github.com/tomislavrupic/FRACTAL-RECALL/releases/download/v0.5.0/FRACTAL-RECALL-0.5.0-macOS-arm64.zip) for Apple Silicon, macOS 12+. AU, VST3 and standalone app. All three are signed, Apple notarized and stapled.
- [Windows 0.5.0 build in progress](https://github.com/tomislavrupic/FRACTAL-RECALL/actions/runs/51642657643). [Windows 0.3.0](https://github.com/tomislavrupic/FRACTAL-RECALL/releases/download/v0.3.0/FRACTAL-RECALL-0.3.0-Windows-x64.zip) remains available without the new mode.
- [Complete 0.5.0 plugin source](https://github.com/tomislavrupic/FRACTAL-RECALL/releases/download/v0.5.0/FRACTAL-RECALL-0.5.0-source.zip) including the build instructions, JUCE 8.0.14, HRIR data and license notices.

This repository contains the landing page and release workflow. The plugin source is attached separately to each binary release under AGPLv3. The automatic GitHub source archives cover this website repository.

## Listen

The Source Hotline is a layered performance made with Sound recordings and the FRACTAL RECALL AU. Dry to Mantra compares the same riff at matched levels, first dry and then with one unmodified Source Harmonics preset. All five Hotline patches are included in 0.5.0. The optional Apple preset files are separate release assets.

The two films use the original stereo audio, English captions and poster frames. Full-resolution copies are attached to the release. The native panel screenshot shows the real processor. The campaign illustration and fictional operator artwork were made with image generation tools.

## Site maintenance

Serve the static site locally with `python3 -m http.server 4177 --directory site`. Test the players, keyboard navigation, interface zoom and platform links before pushing site changes. The Pages workflow deploys the contents of `site/` from main.

The Windows workflow verifies the corresponding-source archive against its SHA-256 digest and checks the JUCE revision before building the VST3, standalone and both test suites on a Windows x64 runner. The separate Mac preview helper is excluded. See [the Windows workflow](.github/workflows/windows-build.yml).
