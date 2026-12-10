# Teaching Practice: Competencies edition

The live Competencies website is the source of the questions, chapter order, signposts and spoken answers. Existing interview banks and the old reader are preserved in the parent project; they are not mixed into this edition.

The Pages workflow checks Competencies hourly and rebuilds only when its revision changes. The workflow can also be run manually. It publishes the PreTeXt reader and one A4 PDF from the same source revision.

To build locally, use PreTeXt 2.57.0. Generate the book with `python generate.py /path/to/competencies` or use the included source snapshot. Convert the preserved cover in `../external/images/` to `assets/cover.pdf` as shown in the parent Pages workflow. Run `pretext build web` and `pretext build print` from this folder. Questions remain verbatim; new material belongs in Competencies.
