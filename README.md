# 🧩 Performance Optimization Report

## 1. Timeout on Banner at Page Load

**DevTools / Tools Used:**  
Chrome DevTools → Performance

**Observation:**
- Component used `setTimeout` to delay UI rendering by 3 seconds.  
- Caused unnecessary async state updates and risked updating unmounted components.

**Methodology:**
- Identified delayed state update via DevTools.  
- Verified unnecessary timeout by removing it in isolation.

**Fix:**
- Removed `setTimeout` to make banner appear instantly.

**Proof of Fix:**
- Banner now appears immediately on page load.  
- No background timers run.

---

## 2. Largest Contentful Paint (LCP) Element

### 2.1 Background Image

**DevTools / Tools Used:**  
Chrome DevTools → Performance, Lighthouse

**Observation:**
- LCP element: large background image from external URL.  
- Overlay `bg-black bg-opacity-50` made image almost invisible.

**Methodology:**
- Used Lighthouse → Performance → LCP metric.  
- Examined rendered UI — image not visually impacting users.

**Fix:**
- Removed background image entirely.

**Proof of Fix:**
- Average LCP improved (from ~2.0s → ~1.7s).

---

## 3. Back Navigation Performance Optimization

**DevTools / Tools Used:**  
Chrome DevTools → Console, Performance

**Observation:**
- `handleBackToOverview` looped `Math.random() * Math.PI * Math.E` 100,000 times unnecessarily.  
- Console logged: `Back navigation took: 1.4 ms`.

**Methodology:**
- Profiled function execution in DevTools, identified unnecessary computation.  
- Verified loop not needed for functionality.

**Fix:**
- Removed computation loop.

**Proof of Fix:**
- Console now logs: `Back navigation took: 0 ms`.  
- State updates correctly, navigation remains functional.

---

## 4. Dashboard Selection Performance Optimization

**DevTools / Tools Used:**  
Chrome DevTools → Console, Performance, Web Vitals

**Observation:**
- `handleViewDashboard` had heavy synchronous computations:
  - Loop: 200,000 iterations of `Math.cos(i) * Math.sin(i)`.  
  - Iterated all DOM elements and called `getBoundingClientRect()`.
- Console logged: `Dashboard selection took: 8.6 ms`.  
- Caused **INP spike (Interaction to Next Paint = 10,800 ms)**.

**Methodology:**
- Used Chrome DevTools → Performance tab to measure time spent in `handleViewDashboard`.  
- Identified heavy loops and forced layout calls via Flamegraph → main thread blocked.

**Fix:**
- Removed unnecessary loops and DOM reads.  
- Kept only state update and performance logging.

**Proof of Fix:**
- INP dropped: **10,800 ms → 32 ms**.  
- Console now logs: `Dashboard selection took: 0 ms`.

---

## 5. Cumulative Layout Shift (CLS)

**DevTools / Tools Used:**  
Chrome DevTools → Lighthouse, Performance

**Observation:**
- CLS value: **0.2810 (poor)**.  
- Heavy synchronous computations blocked rendering → layout shifts occurred when elements appeared.

**Methodology:**
- Used Performance tab, identified initial render loops blocking main thread.  
- Removed blocking computation without altering visible UI.

**Fix:**
- Removed heavy computation in `useEffect`.

**Proof of Fix:**
- CLS value after fix: **0 (excellent)**.  
- Layout visually stable, no unexpected shifts.

---

## 6. Core Web Vitals & General Performance Issues

**DevTools / Tools Used:**  
Chrome DevTools → Performance, Lighthouse

**Observation:**
- Heavy computations (loops, recursive Fibonacci, large DOM reads) blocked main thread.  
- INP: **10,800 ms**, interactions extremely delayed.

**Methodology:**
- Profiled heavy functions (`handleHeavyClick`, `handleViewDashboard`).  
- Identified root causes → loops, forced layout.

**Fix:**
- Replaced recursive computations with iterative versions.  
- Deferred heavy data generation using `setTimeout(..., 0)`.  
- Removed unnecessary DOM reads and layout forcing.

**Proof of Fix:**
- Page loads instantly, interactions smooth.  
- INP: **32 ms**.  
- Console logs: `Heavy computation took: 30.4 ms`.  
- LCP improved, CLS reduced to **0.0054**.

---

## 7. Optimized Image Assets (LCP Improvement via WebP Conversion)

**DevTools / Tools Used:**  
Chrome DevTools → Performance → Network panel  
Lighthouse → Performance → LCP element

**Observation:**
- While Lighthouse did not flag the image as the Largest Contentful Paint (LCP) element,  
  manual inspection identified a large Unsplash-hosted image being loaded on initial render.

**Findings:**
- Source: External CDN (`images.unsplash.com`)  
- Transfer Size: ~131 KB  
- Load Duration: ~5.31 ms

**Methodology:**
- Used Chrome DevTools → Performance → Network panel to analyze the image fetch.  
- Converted the image to **WebP** format and served it locally to reduce dependency and transfer size.

**Fix:**
- Converted the large image to WebP.  
- Stored optimized image under `src/assets/images/`.  
- Replaced external link with local import to remove CDN dependency.  
- Added explicit width and height attributes to avoid layout reflows.

**Result:**
- Optimized image works as expected without affecting user-visible content or visual stability.  
- Overall performance impact remained minimal.
