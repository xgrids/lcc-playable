# LCC Web SDK version

lcc-playable renders scenes with the **LCC Web SDK** from XGRIDS. The SDK is closed source and is installed from npm
as the dependency `@xgrids-sdk/lcc-sdk-three` (`npm install`; pinned in `package.json`). Its code and type
declarations are in `node_modules/@xgrids-sdk/lcc-sdk-three/dist/`; the package also carries `LICENSE.txt` and
`THIRD-PARTY-NOTICES.txt`.

| | |
|-|-|
| Version | **0.6.8** (pinned in `package.json`) |
| Source | npm: `@xgrids-sdk/lcc-sdk-three` |
| Check | `npm install` verifies the package integrity from `package-lock.json` |
| Terms | XGRIDS terms (`LICENSE.txt` in the package). The SDK may be redistributed inside your game (`npm run build` includes it and writes its license and notices to `THIRD_PARTY_NOTICES.txt`). |

## What lcc-playable uses

- `LCCRender.load({camera, scene, renderer, renderLib, canvas, dataPath, appKey, useEnv, useIndexDB, loadingEffect,
  maxHostCacheSize, maxGpuCacheSize, ...})`, `LCCRender.update()`, `LCCRender.unload()`,
  `LCCRender.dispose()`.
- On the loaded scene: `setMaxSplats`, `setLodAutoLevelUp`, `checkFrameStable`, `intersectsRayFromOriginExt`
  (collision rays), `raycastFromOrigin` (splat rays).

Not used: the clip calls (`setClipBox`, `setClipPrism`, `setClipPlane`). In 0.6.4 tests on the Stanford sample, any
box or prism also removed the environment (sky) splats, and planes along Z cut either the whole scene or nothing, so
they could not remove floating splats above a scene (not re-tested on 0.6.8). For dark blobs in the sky, use
`sky: 'plain'` (docs/api.md). Also not used (new in 0.6.8): loading/shader effects (`loadingEffect` object form,
`SplatShaderEffect`, `registerEffect`, `startEffect`) and the LOD selection options `setLodSelectMode`,
`setMinSplats`.

Everything else (ground, walkability, collision for scenes without a mesh, cameras, physics) is lcc-playable's own code
and reads the scene files directly. Issues found in 0.6.4 and reported to XGRIDS are worked around in that code; when
an SDK release fixes one, the workaround can go.

## Scene format

The scene files follow the open [LCC2 format](https://github.com/xgrids/LCC2Whitepaper) from XGRIDS (version 0.0.3 in
the samples): the `.lcc2` JSON, splats in `data/3dgs/*.sog`, collision meshes as PLY, and `.btree` BVH files.
lcc-playable reads the JSON, the PLY meshes and the `.sog` files itself, without the SDK. Use the white paper, and the
other repositories at https://github.com/xgrids, when you need more than the SDK offers; the SDK is not planned to
get editing calls. The white paper has its own license terms: games show "Data Organization Format originated from XGRIDS" on the
loading screen (`src/ui.js`), and the build writes the other notices to `THIRD_PARTY_NOTICES.txt`.

## Upgrading

lcc-playable follows the published SDK releases. To move to a new version:

1. `npm install --save-exact @xgrids-sdk/lcc-sdk-three@<version>` (updates `package.json` and `package-lock.json`).
2. Read the SDK's release notes and `node_modules/@xgrids-sdk/lcc-sdk-three/dist/lcc-sdk-three.d.ts` for changes to
   the calls listed above.
3. `npm run lint && npm run typecheck && npm test`, then run the four examples with `npm run check -- games/<id> --auto`
   on a scene with a collision mesh and on one without (see [CONTRIBUTING.md](../CONTRIBUTING.md)), and one build with
   `npm run check -- dist/<id> --dist --auto`.
4. Update the version in this page and add a `CHANGELOG.md` entry.

Games you already built keep the SDK version they were built with; rebuild them to update.
