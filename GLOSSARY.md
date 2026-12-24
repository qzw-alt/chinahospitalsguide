# China Hospitals Guide

chinahospitalsguide.com is a directory of Chinese hospitals and treatment guides for international patients. This context covers how content becomes the published site.

## Language

**Site output**:
The static pages and files produced into `_site/` by a build and served by Cloudflare Pages.
_Avoid_: dist, build folder, output directory

**Post-build transform**:
A named step that rewrites or adds pages in the **Site output** after Eleventy has run.
_Avoid_: injector, plugin, post-processing script

**Post-build pipeline**:
The ordered sequence of **Post-build transforms** and **Opaque steps** that runs on the **Site output** between Eleventy and the link audit.
_Avoid_: build chain, script list

**Opaque step**:
A step in the **Post-build pipeline** that delegates to an existing command rather than being a **Post-build transform**.
_Avoid_: black box, wrapper

**Site session**:
The single seam through which a **Post-build transform** lists, reads, and writes files in the **Site output**.
_Avoid_: site handle, context object

**Site facts**:
The facts about the site that every page and every build step must agree on: its name and URL, legal operator, company number, contact channels, and analytics identifiers.
_Avoid_: config, settings, constants

**Published surface**:
The set of paths that belong to the published site — and the set the build steps skip (internal docs, drafts, duplicate content).
_Avoid_: whitelist, ignore list, exclude rules

**Marker**:
An attribute or comment left in a page that tells a **Post-build transform** its content has already been inserted.
_Avoid_: tag, signature

**Golden snapshot**:
A saved copy of the **Site output** from a known-good build, used to prove a refactor leaves the published site byte-for-byte unchanged.
_Avoid_: baseline, reference build

**Legacy blog page**:
A blog article stored as a hand-written HTML page under `blog/` rather than an Eleventy-templated Markdown post.
_Avoid_: old post, static blog HTML
