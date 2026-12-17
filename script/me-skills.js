/**
 * Pack the About page's skill chips around their spheres without changing list
 * order. The wrapped CSS layout stays readable if packing cannot be used.
 */
(() => {
    "use strict";

    // Reserve room between rotated bounds and cap the edge search per cloud.
    const GAP = 10;
    const EDGE = 4;
    const MAX_CHIPS = 24;
    const PLACED = "skills-cloud--placed";

    // Chips switch from horizontal to a one-shot tilt on viewport entry.
    const WAITING = "skill-chip--waiting";
    const ENTERED = "skill-chip--entered";
    const MAX_TILT_DELAY = 840;

    /** Return a local, repeatable random stream keyed by a stable string. */
    function seededRandom(key) {
        let seed = 2166136261;
        for (const char of key) {
            seed = Math.imul(seed ^ char.codePointAt(0), 16777619);
        }
        return () => {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
            return seed / 4294967296;
        };
    }

    /** Find a nearby free position, favoring a compact cloud over tall stacks. */
    function findSlot(width, w, h, occupied, biasX, biasY) {
        const xs = new Set([EDGE, width - EDGE - w, (width - w) / 2]);
        const ys = new Set([-h / 2]);
        for (const box of occupied) {
            xs.add(box.x - w).add(box.x + box.w).add(box.x + (box.w - w) / 2);
            ys.add(box.y - h).add(box.y + box.h).add(box.y + (box.h - h) / 2);
        }
        let best;
        let bestScore = Infinity;
        for (const x of xs) {
            if (x < EDGE || x + w > width - EDGE) continue;
            for (const y of ys) {
                const dx = x + w / 2 - width / 2 - biasX;
                const dy = (y + h / 2 - biasY) * 1.8;
                const score = dx * dx + dy * dy;
                if (score >= bestScore) continue;
                const overlaps = occupied.some(box => (
                    x < box.x + box.w && x + w > box.x &&
                    y < box.y + box.h && y + h > box.y
                ));
                if (!overlaps) {
                    best = { x, y, w, h };
                    bestScore = score;
                }
            }
        }
        return best;
    }

    /** Pack inflated, rotated rectangles, then normalize their vertical origin. */
    function pack(width, diameter, sizes, seed) {
        if (width < diameter + GAP + 2 * EDGE || sizes.length > MAX_CHIPS ||
            sizes.some(pair => pair.some(size => !Number.isFinite(size) || size <= 0))) {
            return null;
        }
        const random = seededRandom(seed);
        const order = sizes.map((_, index) => index);
        for (let i = order.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [order[i], order[j]] = [order[j], order[i]];
        }

        const core = diameter + GAP;
        const occupied = [{ x: (width - core) / 2, y: -core / 2, w: core, h: core }];
        const positions = [];
        for (const index of order) {
            const [w, h] = sizes[index];
            const maxAngle = width < 400 ? 0.9 : 2;
            const angle = maxAngle * (0.25 + 0.75 * random()) * (random() < 0.5 ? -1 : 1);
            const radians = Math.abs(angle) * Math.PI / 180;
            const cos = Math.cos(radians);
            const sin = Math.sin(radians);
            const rotatedWidth = Math.ceil(w * cos + h * sin) + GAP;
            const rotatedHeight = Math.ceil(h * cos + w * sin) + GAP;
            const slot = findSlot(width, rotatedWidth, rotatedHeight, occupied,
                (random() - 0.5) * 24, (random() - 0.5) * 24);
            if (!slot) return null;
            occupied.push(slot);
            positions[index] = {
                x: slot.x + (slot.w - w) / 2,
                y: slot.y + (slot.h - h) / 2,
                angle
            };
        }
        const top = Math.min(...occupied.map(box => box.y));
        const bottom = Math.max(...occupied.map(box => box.y + box.h));
        return { top, height: bottom - top, positions };
    }

    /** Measure and key only geometry inputs, not the height the packer writes. */
    function measure(state) {
        const width = state.cloud.getBoundingClientRect().width;
        const diameter = state.sphere.getBoundingClientRect().width;
        const sizes = state.chips.map(chip => {
            const style = getComputedStyle(chip);
            return [parseFloat(style.width), parseFloat(style.height)];
        });
        const key = [width, diameter, ...sizes.flat()].join(",");
        if (key === state.key) return null;
        state.key = key;
        return { state, layout: pack(width, diameter, sizes, state.seed), diameter };
    }

    /** Apply a complete layout in one batch, or restore normal flow. */
    function render({ state, layout, diameter }) {
        const { cloud, chips } = state;
        const wasPlaced = cloud.classList.contains(PLACED);
        if (!layout) {
            cloud.classList.remove(PLACED);
            if (wasPlaced) {
                for (const chip of chips) {
                    if (chip.classList.contains(WAITING)) entryObserver?.unobserve(chip);
                    // Dropping out of packing must not restart a completed or active tilt.
                    chip.classList.remove(ENTERED);
                }
            }
            return;
        }
        cloud.style.setProperty("--skills-layout-height", `${layout.height}px`);
        cloud.style.setProperty("--skills-sphere-top", `${-layout.top - diameter / 2}px`);
        layout.positions.forEach(({ x, y, angle }, index) => {
            const { style } = chips[index];
            style.setProperty("--chip-x", `${x}px`);
            style.setProperty("--chip-y", `${y - layout.top}px`);
            style.setProperty("--chip-angle", `${angle}deg`);
        });
        cloud.classList.add(PLACED);
        if (!wasPlaced && entryObserver) {
            for (const chip of chips) {
                if (chip.classList.contains(WAITING)) entryObserver.observe(chip);
            }
        }
    }

    // Changing a cloud's generated height must not enqueue new placement work.
    // Chip and sphere border-box changes also catch font and text reflow.
    if (!("ResizeObserver" in window)) return;
    const states = new WeakMap();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let entryObserver = null;
    // Without viewport observation or split transforms, keep the static tilt.
    if (!motion.matches && typeof window.IntersectionObserver === "function" &&
        window.CSS?.supports("translate", "0px")) {
        entryObserver = new IntersectionObserver(entries => {
            if (!entryObserver) return;
            for (const { target, isIntersecting } of entries) {
                if (!isIntersecting || !states.get(target).cloud.classList.contains(PLACED)) {
                    continue;
                }
                entryObserver.unobserve(target);
                target.classList.replace(WAITING, ENTERED);
            }
        });
        motion.addEventListener("change", ({ matches }) => {
            if (!matches || !entryObserver) return;
            // Settle all chips immediately; turning motion back on won't rewind them.
            entryObserver.disconnect();
            entryObserver = null;
            for (const chip of document.querySelectorAll(`.${WAITING}, .${ENTERED}`)) {
                chip.classList.remove(WAITING, ENTERED);
            }
        });
    }

    const pending = new Set();
    let frame = 0;
    const observer = new ResizeObserver(entries => {
        for (const { target } of entries) {
            const state = states.get(target);
            if (target === state.cloud) {
                const width = target.getBoundingClientRect().width;
                if (width === state.observedWidth) continue;
                state.observedWidth = width;
            }
            pending.add(state);
        }
        if (!pending.size || frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            const updates = [...pending].map(measure);
            pending.clear();
            updates.filter(Boolean).forEach(render);
        });
    });

    // The layout includes this script at the end of the About page's body.
    for (const cloud of document.querySelectorAll(".skills-categories .skills-cloud")) {
        const sphere = cloud.querySelector(".skills-sphere");
        const heading = sphere?.querySelector("h4");
        const chips = [...cloud.querySelectorAll(".skills-list > .skill-chip")];
        if (!heading || !chips.length || chips.length > MAX_CHIPS) continue;
        const state = { cloud, sphere, chips, seed: heading.id };
        if (entryObserver) {
            chips.forEach((chip, index) => {
                // Keep the stagger independent of the packer's angle and placement stream.
                const random = seededRandom(`tilt:${state.seed}:${index}:${chip.textContent}`);
                const delay = Math.floor(random() * MAX_TILT_DELAY);
                chip.style.setProperty("--chip-tilt-delay", `${delay}ms`);
                chip.classList.add(WAITING);
            });
        }
        for (const target of [cloud, sphere, ...chips]) {
            states.set(target, state);
            observer.observe(target, { box: "border-box" });
        }
    }
})();
