# Curb Use Strip Planner

Lay out loading, pickup, and parking segments along a block and spot gaps or overages on a scaled strip.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/curb-use-strip-planner/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Edit the frontage and segment lengths and select Draw layout. The table shows start and end stations measured from the first end of the block. The marker identifies the entered frontage even if segments extend past it.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
