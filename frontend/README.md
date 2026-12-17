# Action Item: Web Performance 🚀

In this Action Item you will:

- 🚦 Use `Lighthouse` to diagnose performance problems in our application
- 📡 Setup `Sentry` to monitor the web performance users' experience
- 🔬 Understand our bundle with the `bundle analyzer`
- 🧠 Optimize performance using: `code splitting`, `lazy loading`, `compression`, `dynamic imports` and `minification` among others

![web-performance](examples/web_performance.png)

## 🚀 Challenges

### 1. Diagnosis

- [x] 1. **🟢 EASY** Run a `Lighthouse` diagnosis on your local machine
- [x] 2. **🟢 EASY** Setup `Sentry` to monitor the `Core Web Vitals` in `production`
- [x] 3. **🟢 EASY** 🎁 Bonus: Extract the `Critical Rendering Path` with `Performance Insights`

### 2. Static Assets Optimization - `CSS`, `Images` & `Fonts`

- [ ] 4. **🟡 MEDIUM** Server Optimization
- [ ] 5. **🟡 MEDIUM** Preparation: Split the `Webpack` configuration to be environment-specific
- [ ] 6. **🟡 MEDIUM** Images Optimization with Webpack
- [ ] 7. **🟡 MEDIUM** Fonts Optimization with Webpack
- [ ] 8. **🟡 MEDIUM** CSS Optimization with Webpack

### 3. JavaScript Optimization

- [ ] 9. **🟢 EASY** JavaScript Bundle Analysis with Webpack
- [ ] 10. **🟢 EASY** Remove unused dependencies
- [ ] 11. **🟡 MEDIUM** Minification, Uglification and Compression for JavaScript
- [ ] 12. **🟡 MEDIUM** Code splitting and lazy loading with Webpack

### 4. Framework Specific Optimization - `React`

- [ ] 13. **🔴 HARD** Optimize our code using `React.memo`, `useCallback` and `useMemo`
- [ ] 14. **🔴 HARD** Getting our `Lighthouse` score above `90` 🔥
- [ ] 15. **🔴 HARD** 🎁 Bonus: Implement `Server Side Rendering` with Next.js 🚀

### Getting Started 🚀

1. You will need an `API Key`🔑 to make the requests to the `MoviesAPI`. You can get one [here](https://developers.themoviedb.org/3/getting-started/introduction).
2. Copy the `.env.example` file into a new `.env` file and add your `API Key` there. Your `.env` file should look something like this:

```bash
API_KEY=affc0edf3f789f9357f1d525ba2cdn23
```

3. Check `package.json` to see the scripts available.

- 🚀 Run `npm run dev` to run the app.
- ✅ Run `npm test` to run the `unit tests`.
- 🌐 Run `npm run cy:run` to run the `end-to-end` tests.
- 🔌 Run `npm run server:kill` to kill the server if it is still running after the `e2e` tests

4. [Click here to see the starting point.](https://bare-bone-starting-point.netlify.app/)

### Step by Step Instructions

#### 1. Diagnosis

---

<details closed>
<summary>CLICK ME! - SOLUTION: 1. Run a Lighthouse diagnosis</summary>
<br>

Run the app in `production` mode with `npm run production` and go to [localhost:3000](http://localhost:3000).

**Note: the current application is not optimized at all and includes many redundant packages to mirror a production application that was not optimized.**

##### Run a `Lighthouse` diagnosis

You can run `Lighthouse` in your dev tools or [here](https://web.dev/measure/?url=http%3A%2F%2Flocalhost%3A3000%2F%3Fsearch%3DGodfather%26page%3D1).

For best results make sure you are running it in `IncognitoMode`, both on `Desktop` `Mobile` and only the `Performance` analysis:
![lighthouse-settings](examples/task_01/lighthouse_settings_desktop.png)

##### 1.1.2 Check out the results and save a screenshot

##### Desktop Results - Homepage

![lighthouse-initial-desktop](examples/images/task_01/initial-lighthouse-score.png)

##### Mobile Results - Homepage

![lighthouse-initial-mobile](examples/task_01/lighhouse_results_mobile.png)

**🚀 [VIDEO SOLUTION - Running Lighthouse](https://www.loom.com/share/533a3a5210bc4c00a1870e8f7abd4813)**

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 2. Setup Sentry to monitor the Core Web Vitals</summary>

Follow the [instructions here](https://docs.sentry.io/platforms/javascript/guides/react/) to set up RMU(Real User Monitoring) using `Sentry`.

**💡 HINT: You would need to create a `Sentry` account.**

#### Using `Sentry`:

1. Run the application in `production`:

```bash
npm run production
```

2. Visit the application in an `incognito` window:

- open the `Network Tab` and set the `Throthlling` to `Slow 3G` or `Fast 3G`

3. Visit different pages

- make a couple of movie searches
- visit different movie pages

4. Check the real `Core Web Vitals` in `Sentry`:
   ![sentry-core-web-vitals](examples/task_01/sentry-web-vitals.png)

**Sentry also shows us how heavy our `resources` are. As you can see our current bundle is over 6MB:**

![bundle-size-sentry](examples/task_01/bundle-size-sentry.png)

#### Video Solutions:

1. **[VIDEO SOLUTION - Setting up Sentry](https://www.loom.com/share/6d28bb3f963a4c499f768cf0e001a85e)**
2. **[VIDEO SOLUTION - Using Sentry](https://www.loom.com/share/6d28bb3f963a4c499f768cf0e001a85e)**

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 3. Extract the Critical Rendering Path with Performance Insights</summary>

We can extract the critical rendering path by using the new Performance Insight tool from Google Chrome. For a full guide on how to use it check out the [official documentation](https://developer.chrome.com/docs/devtools/performance-insights).

1. Run the app in production:
```bash
npm run production
```

2. Open the app in an Incognito Window

3. Run the `Performance Insight` tool: 
![running_performance_insights](examples/images/task_03/running_performance_insights.png)

4. Check out the `Critical Rendering Path`: 
![critical-rendering-path](examples/images/task_03/critical-rendering-path.png)
Try to answer the following questions:
- What are the render-blocking requests?
- What is be biggest CLS window?

We will run both `Sentry` and `Performance Insights Analysis` for all the following tasks to check our results.

</details>

---

#### 2. Static Assets Optimization - `CSS`, `Images` & `Fonts`

<details closed>
<summary>CLICK ME! - Walkthrough: 3. Server Optimization </summary>

#### Server or CDN Optimization 
In a real-life scenario, you would have to change your server or cloud service settings but for now, we will just update the options we use to run `serve` - our production server. You can check out the [documentation for `serve` here](https://www.npmjs.com/package/serve).

#### 1. Enable Compression
`Serve` will compress our static assets and add the appropriate headers to the response so clients know that they can request a compressed version of the asset. This will apply to all our static assets: CSS Files, JavaScript Files and Images.

In the `package.json` file:
```diff
  "scripts": {
-   "production": "npm run build && serve build -p 3000 --no-compression --no-etag --single",
+   "production": "npm run build && serve build -p 3000 --no-etag --single",
    "build": "webpack",
    "start": "webpack serve",
```

#### 2. Enable `HTTP Caching` 
Once enabled, the server will send an `Etag` header with each one of our resources. The `Etag` is a unique hash, that gets regenerated if the file changes. If the `Etag` does not change on a resource, the browser will use the cached one(computer memory), which makes subsequent requests to the page much faster.

In the `package.json` file:
```diff
  "scripts": {
-   "production": "npm run build && serve build -p 3000 --no-etag --single",
+   "production": "npm run build && serve build -p 3000 --single",
    "build": "webpack",
    "start": "webpack serve",
```

#### 3. Run the application:
```bash
npm run production
```

#### 4. Check the headers of the static assets requests in the `Network` tab:
- Go the the Network tab in your browser
- Check the headers on the `*.bundle.js` file
- Make sure the `Content-Encoding` is `gzip` and there is an `Etag` header present
![headers](examples/images/task_04/headers-compression-etag.png)

#### 5. Run a `Lighthouse` analysis(Desktop) and notice the change in the final score:
![before-after](examples/images/task_04/before-after.png)

> Note: Make sure compression and HTTP Caching are working in your production applications before going into other optimizations. They are one of the low hanging fruits but have a huge impact on the user experience.

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 4. Preparation - Split the Webpack configuration for different environments </summary>

### Webapck Setup - Separate the config

We will need to split our `webpack` configuration depending on the environment - the `production` configuration will be focused on performance optimizations that are not needed in `development`.

![webpack-config-architecture](examples/images/task_05/webpack-config-architecture.png)

We will use `webpack-merge` for that:

1. Install `webpack-merge`:

```bash
npm install --save-dev webpack-merge
```

2. Split your `webpack` config:
   2.1 Rename the main config to common:

```bash
mv webpack.config.js webpack.common.js
```

2.2 Create a new config for each environment:

```bash
touch webpack.dev.js
touch webpack.prod.js
```

We will split the `config` as follows:

- all the shared config goes in `webpack.common.js`
- the settings that change between `production` and `dev` go into the respective files

In `webpack.dev.js`:

```javascript
const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");

module.exports = merge(common, {
  mode: "development",
  devtool: "inline-source-map",
  devServer: {
    port: 3000,
    historyApiFallback: true,
    static: {
      publicPath: "/",
    },
  },
});
```

In `webpack.prod.js`:

```javascript
const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");

module.exports = merge(common, {
  mode: "production",
});
```

**IMPORTANT: Setting `mode: production` in our `webpack` configuration enables `Tree Shaking` for our bundle. This will decrease our bundle size from 6.3 MB to around 1MB by removing all the code that is not used from our codebase and the dependencies(node_modules).**

In `webpack.common.config`:

```diff
module.exports = {
    ...
-   mode: "development",
    plugins: [new HtmlWebpackPlugin({
        template: path.join(__dirname, "public", "index.html")
    })],
-    devServer: {
-       ...
-    },
```

In `package.json` add:

```diff
    "scripts": {
-     "dev": "webpack serve",
+     "dev": "webpack serve --open --config webpack.dev.js",
-     "build": "webpack"
+     "build": "webpack --config webpack.prod.js",
-     "start": "webpack serve"
+     "start": "webpack serve --config webpack.dev.js"
    },
```

In `.eslintignore` add to ignore the `webpack` files as they are not written in `ES6+`:

```diff
-webpack.config.js
+webpack.*.js
jest.config.js
```


> Note: in the following tasks we will use the different configs to optimize our build process. 

### Solution:
- [Video Guide - Splittig the Webpack Configuration]()
- Code Solution - `git checkout 02-02-split-webpack-configuration`

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 4. Images Optimization with Webpack</summary>
<br/>

One of the heavist part of our applications are images. In this sections we will focus on optimizing both:
- static images(the ones in the assets folder)
- images served from the backend

> Note: optmizing the images has usually the biggest impact on the web performance score.

For the images included in our bundle, we will use `Webpack` to optimize them. First, install the `image-minimizer-webpack-plugin`:
```bash
npm install image-minimizer-webpack-plugin imagemin --save-dev
```

We will also install the plugins needed for `lossy` optimization. That mean we will tradeoff a bit of image quality for a lot better performance:
```bash
npm install imagemin-gifsicle imagemin-jpegtran imagemin-optipng imagemin-svgo imagemin-webp --save-dev
```

In your `webpack.prod.js` we will setup the images to be transformed to `webp` the best format for the web:
```diff
const common = require("./webpack.common.js");
+const ImageMinimizerPlugin = require("image-minimizer-webpack-plugin");

module.exports = merge(common, {
     mode: "production",
+    optimization: {
+      minimizer: [
+        new ImageMinimizerPlugin({
+          generator: [
+            {
+              // You can apply generator using `?as=webp`, you can use any name and provide more options
+              preset: "webp",
+              implementation: ImageMinimizerPlugin.imageminGenerate,
+              options: {
+                // Please specify only one plugin here, multiple plugins will not work
+                plugins: ["imagemin-webp"],
+              },
+            },
+          ],
+          minimizer: {
+            implementation: ImageMinimizerPlugin.imageminMinify,
+            options: {
+              // Lossless optimization with custom option
+              // Feel free to experiment with options for better result for you
+              plugins: [
+                ["gifsicle", { interlaced: true }],
+                ["jpegtran", { progressive: true }],
+                ["optipng", { optimizationLevel: 5 }],
+              ],
+            },
+          },
+        }),
+      ],
+    },
+  });

....

```

You can explore the documentation for:
- [General Image Optimization options](https://webpack.js.org/plugins/image-minimizer-webpack-plugin/#optimize-with-imagemin)
- [Generator options to create webp files here](https://webpack.js.org/plugins/image-minimizer-webpack-plugin/#loader-generator-example-for-imagemin)


### Modify the image imports in our code
We will now need to add query parameters so the `ImageMinimizer` knows which images to transform to `webp`. In our code, find all the images, and replace their `import` path. For example, in [src/components/SearchBar.tsx](src/components/SearchBar.tsx):
```diff
-import backgroundImage from "../assets/search-header.jpeg";
+import backgroundImage from "../assets/search-header.jpeg?as=webp";
```

In [src/components/Footer.tsx](src/components/Footer.tsx):
```diff
-import logoWhite from "../assets/logo-white.png";
+import logoWhite from "../assets/logo-white.png?as=webp";
```

In [src/utils/MovieApiClient.ts](src/utils/MovieApiClient.ts):
```diff
-import placeholder from "../assets/movie-placeholder.png";
+import placeholder from "../assets/movie-placeholder.png?as=webp";
```

And to make the new imports work with `TypeScript`, in [src/global.d.ts](src/global.d.ts) add the following:
```typescript
declare module "*.png?as=webp" {
  const value: any;
  export = value;
}

declare module "*.jpeg?as=webp" {
  const value: any;
  export = value;
}

declare module "*.jpeg?as=webp" {
  const value: any;
  export = value;
}
```

#### Check your results

##### 1. Run the build 
```bash
npm run build
```

##### 2. Check the generated images
```bash
npm run build
```

##### 4. Run the app in production
```bash
npm run production
```

##### 4. Run a `Lighhouse` diagnosis(Desktop settings)
We did not notice a considerable score increase after optimizing the images due to the fact they where already very small.


Although we where able to optimize our static images, the ones coming from the API are still too big. In the next section we will fixt that:
![next-image-challenge](examples/images/task_06/next_image_issue.png)


### Solution:
- [Video Guide - Splittig the Webpack Configuration]()
- Code Solution - `git checkout 02-03-image-optimization-basics`


</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 5. Fonts Optimization with Webpack </summary>

https://webpack.js.org/guides/asset-management/#loading-fonts


</details>
 
---

<details closed>
<summary>CLICK ME! - Walkthrough: 6. CSS Optimization with Webpack </summary>

In the following steps, we will optimize our CSS to make it as small as possible and priotise it effectively.
![CSS-optimization](examples/task_03/css-optimization.png)

#### 3.3 🎁 Bonus: Extract and Minify Bundled CSS

In this section, we will:

1. Extract our **CSS** as a separate file that can be cached differently
2. Minify our **CSS** so the file we ship to the browser is smaller

Follow the [instructions here](https://webpack.js.org/plugins/mini-css-extract-plugin/#minimizing-for-production).

Install the `CSS minification` plugin:

```bash
npm install css-minimizer-webpack-plugin --save-dev
```

And a plugin to extract our CSS to separate files:

```bash
npm install --save-dev mini-css-extract-plugin
```

And extend your `webpack.prod.js`:

```diff
const BundleAnalyzerPlugin =
  require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
+const CompressionPlugin = require("compression-webpack-plugin");
+const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = merge(common, {
  mode: "production",
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: "json",
      generateStatsFile: true,
    }),
    new CompressionPlugin({
      filename: "[path][base].gz",
      algorithm: "gzip",
      test: /\.js$|\.css$|\.html$/,
      threshold: 10240,
      minRatio: 0.8,
    }),
    new CompressionPlugin({
      filename: "[path][base].br",
      algorithm: "brotliCompress",
      test: /\.(js|css|html|svg)$/,
      compressionOptions: { level: 11 },
      threshold: 10240,
      minRatio: 0.8,
    }),
+    new MiniCssExtractPlugin({
+        filename: "[name].css",
+        chunkFilename: "[id].css",
+      }),
  ],
+  optimization: {
+    minimizer: [new CssMinimizerPlugin()],
+  }
});
```

![extracted-css-file](examples/task_03/extracted-css-in-build-folder.png)

**IMPORTANT: Extracting our CSS enables us to cache CSS files if they have not changed using HTTP Caching. Users with our cached CSS file(because they have visited the website before) will not have to download it again if it does not change, making the website even faster on subsequent visits.**

**IMPORTANT: Extracting static CSS is not possible with `styled-components`. This is a limitation of CSS in JS, see the [open GitHub Issue here](https://github.com/styled-components/styled-components/issues/1018).**

Our current `wepback.prod.js` looks like this:

```javascript
const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");
const BundleAnalyzerPlugin =
  require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const CompressionPlugin = require("compression-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");

module.exports = merge(common, {
  mode: "production",
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: "json",
      generateStatsFile: true,
    }),
    new CompressionPlugin({
      filename: "[path][base].gz",
      algorithm: "gzip",
      test: /\.js$|\.css$|\.html$/,
      threshold: 10240,
      minRatio: 0.8,
    }),
    new CompressionPlugin({
      filename: "[path][base].br",
      algorithm: "brotliCompress",
      test: /\.(js|css|html|svg)$/,
      compressionOptions: { level: 11 },
      threshold: 10240,
      minRatio: 0.8,
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css",
      chunkFilename: "[id].css",
    }),
  ],
  optimization: {
    minimizer: [new CssMinimizerPlugin()],
  },
});
```

#### 3.4 🎁 Bonus: Extract the `Critical CSS`

We can also extract the `above-the-fold CSS` and ship it in a different file that will be priotised. This will reduce the **CLS**, especially in big applications.

##### 3.4.1 Setup the `html-critical-webpack-plugin` for `webpack`

Follow [the instructions here](https://github.com/anthonygore/html-critical-webpack-plugin).

Install the plugin:

```bash
npm i --save-dev html-critical-webpack-plugin
```

##### 3.4.1 Extend the `webpack` config to extract Critical CSS at build time

And extend your production `webpack` configuration, `webpack.prod.js`:

```diff
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
+const HtmlCriticalWebpackPlugin = require("html-critical-webpack-plugin");
+const path = require("path");

module.exports = merge(common, {
  mode: "production",
  plugins: [
    ...
    new MiniCssExtractPlugin({
      filename: "[name].css",
      chunkFilename: "[id].css",
    }),
+   new HtmlCriticalWebpackPlugin({
+        base: path.resolve(__dirname, 'build'),
+        src: 'index.html',
+        dest: 'index.html',
+        inline: true,
+        minify: true,
+        extract: true,
+        width: 375,
+        height: 565,
+        penthouse: {
+          blockJSRequests: false,
+        }
+      })
  ],
  ...
});
```

This is how our build folder looks now:
![critical-css-in-build-folder](examples/task_03/critical-css-in-build-folder.png)

If you are interested in what the plugin does:

1. Reads the file from disk as defined by the `src` option
2. Extracts the CSS from that file that is deemed as "critical" - it uses `Pupetter` to render the app in the background
3. Writes the new file back to disk with that critical CSS inlined, at the location of the `dest` option

Our final `webpack.prod.js` file looks like this, and we are just getting started:

```javascript
const { merge } = require("webpack-merge");
const common = require("./webpack.common.js");
const BundleAnalyzerPlugin =
  require("webpack-bundle-analyzer").BundleAnalyzerPlugin;
const CompressionPlugin = require("compression-webpack-plugin");
const CssMinimizerPlugin = require("css-minimizer-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const HtmlCriticalWebpackPlugin = require("html-critical-webpack-plugin");
const path = require("path");

module.exports = merge(common, {
  mode: "production",
  plugins: [
    new BundleAnalyzerPlugin({
      analyzerMode: "json",
      generateStatsFile: true,
    }),
    new CompressionPlugin({
      filename: "[path][base].gz",
      algorithm: "gzip",
      test: /\.js$|\.css$|\.html$/,
      threshold: 10240,
      minRatio: 0.8,
    }),
    new CompressionPlugin({
      filename: "[path][base].br",
      algorithm: "brotliCompress",
      test: /\.(js|css|html|svg)$/,
      compressionOptions: { level: 11 },
      threshold: 10240,
      minRatio: 0.8,
    }),
    new MiniCssExtractPlugin({
      filename: "[name].css",
      chunkFilename: "[id].css",
    }),
    new HtmlCriticalWebpackPlugin({
      base: path.resolve(__dirname, "build"),
      src: "index.html",
      dest: "index.html",
      inline: true,
      minify: true,
      extract: true,
      width: 375,
      height: 565,
      penthouse: {
        blockJSRequests: false,
      },
    }),
  ],
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
    ],
  },
  optimization: {
    minimizer: [new CssMinimizerPlugin()],
  },
});
```

#### ✅ Check Your Progress

You can check your progress by running Lighthouse and see how the score improved so far:

```bash
npm run lighthouse
```

Our Lighthouse score so far:
![lighthouse-results](examples/task_03/lighthouse_results.png)

**🚀 [VIDEO SOLUTION - Setting up Compression and CSS Minification](https://www.loom.com/share/3127ccf0c0cd441c8460f8c553ead3c2)**


</details>

---

#### 3. JavaScript Optimization

<details closed>
<summary>Walkthrough: 8 - JavaScript Bundle Analysis with Webpack</summary>

In this step, we will optimize our applications by reducing the amount of JavaScript we ship to the browser. To do so we will:

1. Analyze our bundle with the `webpack bundle analyzer`
2. Reason with the data and understand how can we reduce the bundle

In production, we will set up the `bundle analyzer`:

```bash
   npm install --save-dev webpack-bundle-analyzer
```

In `webpack.prod.js`:

```diff
+const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
  plugins: [
    ...,
+   new BundleAnalyzerPlugin({
+       analyzerMode: "json",
+       generateStatsFile: true
    })
  ]
}
```

And in `package.json`:

```diff
  "scripts": {
    ...
    "build": "webpack --config webpack.prod.js",
    "dev": "webpack serve --open --config webpack.dev.js",
+   "analyze": "webpack-bundle-analyzer build/stats.json --port 5000",
    ...
  },
```

##### And finally, in your terminal run:

```bash
   npm run build
   npm run analyze
```

**🚀 [VIDEO SOLUTION - Adding the Bundle Analyzer](https://www.loom.com/share/00fd6185aa40458687f3210e4965cb32)**

You should see something like this:
![bundle_analyzer_example](examples/task_02/bundle_analyzer_example.gif)

### 2.3 🎁 Bonus: Analyze the cost of each library in `package.json` with Bundlephobia

You can also see the cost of each library you are using by uploading your `package.json` here:

[Click here to scan your `package.json`!](https://bundlephobia.com/scan)

With the results you should already have a good idea of what you can do to improve performance:
![bundle-phobia-results](examples/task_02/bundlephobia.png)

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 3. Understand our bundle with the bundle analyzer </summary>

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 3. Setup compression and minification for our bundle assets</summary>
<br>

In `production` mode, Webpack will do the following out of the box:

- minify javascript code
- apply `tree-shaking` and remove `dead code`(unused packages, etc ...)

#### 3.1. Compress the static assets in production using the [CompressionWebpackPlugin](https://webpack.js.org/plugins/compression-webpack-plugin/#root):

Install the `webpack compression plugin`:

```bash
   npm install compression-webpack-plugin --save-dev
```

In `webpack.prod.js` setup `gzip` compression:

```diff
+const CompressionPlugin = require("compression-webpack-plugin");

module.exports = {
   plugins: [
    ...
+    new CompressionPlugin({
+      filename: "[path][base].gz",
+      algorithm: "gzip",
+      test: /\.js$|\.css$|\.html$/,
+      threshold: 10240,
+      minRatio: 0.8,
+    })
    ...
   ]
};
```

#### 3.2 🎁 Bonus: Set up Brotli as [a better compression algorithm](https://webpack.js.org/plugins/compression-webpack-plugin/#using-brotli) to produce even smaller assets.

In `webpack.prod.js` setup `brotli` compression:

```diff
module.exports = {
   plugins: [
    ...
+    new CompressionPlugin({
+      filename: "[path][base].br",
+      algorithm: "brotliCompress",
+      test: /\.(js|css|html|svg)$/,
+      compressionOptions: { level: 11 },
+      threshold: 10240,
+      minRatio: 0.8,
+    })
    ...
   ]
};
```

Run the `build` and check the build folder:

```bash
npm run build
```

**Webpack now emits three versions of our bundle:**

1. The original one: `*.bundle.js`
2. The one compressed with gzip: `*.bundle.js.gz`
3. The one compressed with brotli: `*.bundle.js.br`

![build_example](examples/task_03/bundle-compressed-example.png)

Depending on the browser requests, the server will send the smallest one in a process called **Content Negotiation**.

**Important: Most modern CDNs and deployment tools like Netlify and Vercel already apply compression to your application.**

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 4. Setup Code Splitting and Lazy Loading with Webpack</summary>
<br>

##### 4.1 Code Splitting with React Router

We can split our bundle by routers so users get the specific code for each route when they visit that one. Check the [docs here](https://reactrouter.com/web/guides/code-splitting) or follow the instructions.

![code-splitting-by-route](examples/task_04/code-splitting-by-route.png)

##### Step by Step

```bash
npm install @loadable/component
npm i --save-dev @types/loadable__component
```

In `App.tsx`:

```diff
-import MainPage from "./views/MainPage";
-import MoviePage from "./views/MoviePage";
+import loadable from "@loadable/component";


+const Loading = () => (<h1>Loading</h1>)

+const LoadableMoviePage = loadable(() => import("./views/MoviePage"), {
+    fallback: <Loading />
+});

export default function App() {
    return (
      <AppContainer>
        <Header></Header>
        <Router>
          <Routes>
            <Route path="/" element={<MainPage />} />
-            <Route path="/movie/:id" element={<MoviePage />}/>
+            <Route path="/movie/:id" element={<LoadableMoviePage />}/>
          </Routes>
          <ScrollToTop />
        </Router>
        <Footer></Footer>
      </AppContainer>
    )
}
```

Hint: You can achieve the same using `React.lazy` if you are using `React`, see the [full docs on `lazy` here](https://reactjs.org/docs/code-splitting.html).

Now run the build command:

```bash
npm run build
```

![bundle-split-folder-build](examples/task_04/bundle-split-folder-build.png)

And the bundle analysis:

```bash
npm run analyze
```

![bundle_split_analysis](examples/task_04/bundle_split_analysis.png)

The `MoviePage` component will be now compiled into a separate bundle file and `lazy loaded` when the users visit that specific page.

##### 4.2 Bonus: Lazy Loading libraries like `lodash` with `dynamic imports`:

We can also increase our score by lazy loading modules that are not needed for the initial load like `lodash`. Checkout `dynamic imports` in the [webpack documentation](https://webpack.js.org/guides/code-splitting/#dynamic-imports).

Because the module will be loaded asynchronously we can only use it in places that accept a `Promise`. To use it in `JSX` we need to add a new `state` that will get updated when the module is

In `MovieCard.tsx`:

```diff
-import _ from "lodash"

export default function MovieCard({ movie }: MovieCardProps) {
  ...
  const theme = useSelector((state: RootState) => state.themeReducer.theme);
+ const [shortPlot, setShortPlot] = useState(movie.overview);


  function plotShorten(text: string, length = 250) {
+    return import("lodash").then((_) => {
+      // dynamic import
+      const shortText = _.default.take(text.split(""), length).join("");
+      setShortPlot(shortText + "...");
    });
  }

+ useEffect(() => {
+   plotShorten(movie.overview);
+ }, [movie]);

  return (
    <MovieCardContainer
      data-testid={`movie-card-container-${movie.id}`}
      onClick={onCardClick}
    >
      <img
        height="238"
        alt="movie-poster"
        src={movieApiClient.buildMoviePosterUrl(movie.poster_path)}
      ></img>
      <MovieCardSummary>
        <MovieTitle
          data-testid={`movie-card-title-${movie.id}`}
          color={context.theme.foreground}
        >
          {movie.title}
        </MovieTitle>
        <MovieDate color={context.theme.foreground}>
          Release Date: {moment(movie.release_date).format("MMM Do YY")}
        </MovieDate>
        <MoviePlot color={context.theme.foreground}>
+         Plot: {shortPlot}
        </MoviePlot>
      </MovieCardSummary>
    </MovieCardContainer>
  );
}
```

Lodash is now lazy-loaded as a separate bundle:
![lodash-lazy-loaded](examples/task_04/lodash_bundle_split_dynamic_import.png)

Our final bundle looks like this:
![examples/final-bundle.png](examples/code_spliting_and_dynamic_import.png)

#### 4. VIDEO SOLUTION

**🚀 [VIDEO SOLUTION - Setting up Code Splitting and Dynamic Imports](https://www.loom.com/share/343ec0843c4c4d73a8fb6b49c6afbecd)**

</details>

---

<details closed>
<summary>CLICK ME! - Walkthrough: 5. Improve the FID - First Input Delay by optimizing re-renders </summary>
<br>

![re-render-optimization](examples/task_05/re-render-optimization.png)

**Note: if you are not using React **in your **day-to-day** job,** try to find the equivalent method used here in your framework of choice. Most frameworks **using a **Component** Tree and** a Virtual DOM have similar mechanisms.**

Before we start optimizing our `React` code, let's check out how often our components re-render:

- Run the app with `npm run dev`
- Go the the React Dev Tools and Check how the app re-renders

**🚀 [VIDEO Guide - Use the React Profiler to check for re-renders](https://www.loom.com/share/f46863c229d94b5fad9fe7fa48bb01ce)**

#### 5.1 Reduce unnecessary re-renders by using `React.memo`

We can use `React.memo` to prevent unnecessary re-renders. For an in-depth explanation of how `React.memo` works [checkout the documentation](https://reactjs.org/docs/react-api.html#reactmemo).

> If your component renders the same result given the same props, you can wrap it in a call to React.memo for a performance boost in some cases by memoizing the result. This means that React will skip rendering the component, and reuse the last rendered result.

As the React Docs say: **"React normally re-renders a component whenever its parent re-renders. With `memo`, you can create a component that React will not re-render when its parent re-renders so long as its new props are the same as the old props. Such a component is said to be memoized.**"

Check the full docs for [React.memo here](https://react.dev/reference/react/memo).

![react-memo-pattern](examples/task_05/react_memo_pattern.png)

**IMPORTANT: `React.memo` is a higher-order component that adds functionality to another component by using composition - remember the Liskov substitution principle and Composition Over Inheritance.**

In the `SimpleMovieCard.tsx` component:

```diff
+import {memo} from 'react';

-export default function SimpleMovieCard({ movieData }: { movieData: Movie }) {
+function SimpleMovieCard({ movieData }: { movieData: Movie }) {
  // ....
}

+export default memo(SimpleMovieCard);
```

**🚀 [VIDEO SOLUTION - Adding `React.memo` to prevent unnecessary re-renders](https://www.loom.com/share/24275d46f7cf4041baf8198212efff59)**

#### 5.2 Decrease `re-rendering` time with `useCallback` and `useMemo`

We can further optimize our application by reducing the time it takes to re-render certain components. You want to focus here on two types of components depending on their position in the component tree and role in the state architecture:

1. Components at the bottom of the component tree - they will most likely re-render the most
2. Components that contain `Context` - they trigger the re-render of all the components connected to that context

To showcase how you can use `useMemo` to decrease `re-rendering` time, we have added a very expensive function in one of our components, the [MovieCredits.tsx](src/components/MovieCredits.tsx).

```typescript
/* START: And Example of a very expensive computation */
function someExpensiveComputation() {
  let result = 1;
  for (let i = 0; i < 1000000000; i++) {
    // console.log(`Progress: ${i/100000} %`);
    result += i;
  }
  return result;
}

const expensiveResult = someExpensiveComputation();
/* END: And Example of a very expensive computation */
```

To optimize the re-rendering process:

1. Analyze the re-rendering process of the `MoviePage` with the profiler
2. Wrap the function with `useMemo`
3. Analyze the re-render again with the profile and check the improvement

Our original profiling analysis for the re-render of the `MoviePage`:
![original-re-render](examples/task_05/step_1_original.png)

Wrap the function execution with `useMemo`:

```typescript
/* START: And Example of a very expensive computation */
function someExpensiveComputation() {
  let result = 1;
  for (let i = 0; i < 1000000000; i++) {
    // console.log(`Progress: ${i/100000} %`);
    result += i;
  }
  return result;
}

const expensiveResult = useMemo(() => someExpensiveComputation(), []);
/* END: And Example of a very expensive computation */
```

Run the profiler again while triggering a re-render by switching the theme:
![use-memo](examples/task_05/step_2_useMemo.png)

To make the page re-render blazing fast we can apply further optimizations:

- use `React.memo` for
- use `React.useCallback` for

We can also use the hook `useCallback` to memoize functions instead of values. A good example is the `renderStars` function in [MoviePage.tsx]:

```typescript
const renderStars = (rating: number) => {
  let stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(i <= rating ? <FaStar key={i} /> : <FaRegStar key={i} />);
  }
  return stars;
};
```

This function will get re-created every time we re-render. We can avoid that by wrapping it in `useCallback`:

```typescript
const renderStars = useCallback(
  (rating: number) => {
    let stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= rating ? <FaStar key={i} /> : <FaRegStar key={i} />);
    }
    return stars;
  },
  [rating]
); // dependency array
```

**💡 HINT: Using memoized versions of your functions and constants will reduce the re-renders of the children components.**

```typescript
// imgSrc will only be computed on the first render or when poster_path changes
const imgSrc = useMemo(() => {
  return movieApiClient.buildMoviePosterUrl(movieData.poster_path);
}, [movieData.poster_path]);
```

Our final analysis for the re-render is about 20 times faster:
![full-optimization](examples/task_05/step_3_full_optimization.png)

**🚀 [VIDEO SOLUTION - Adding `useMemo` and `useCallback` to optimize re-renders](https://www.loom.com/share/5fa7de53d14f4307bea5f0e59ea42a6a)**

**🚀 [VIDEO SOLUTION - More `useMemo` and `useCallback` to optimize re-renders](https://www.loom.com/share/675e39996f4649fbb2a2954b2799ace2)**

</details>

### Step-by-Step Instructions For Bonus Challenges 🎁

---

<details closed>
<summary>CLICK ME! - 6. Walkthrough - Getting our Lighthouse score above 95/100 🔥</summary>
<br>

Our current Lighthouse score is:
![lighthouse](examples/task_06/score_begginning_action_item.png)

Following Lighhouse's recommendations we can improve our score above 90. Here is how far we got in around **3 hours of work**:
![results-lighthouse-final](examples/task_06/score_end_of_action_item.png)

To start, you can run a `Lighthouse` analysis, and check the diagnosis tab. Then try to apply the measures one by one:

![lighthouse-diagnostics](examples/task_06/lighthouse_diagnostics.png)

This is a list of the things we did to get to **95% performance**:

### 1. Clean our bundle

We removed all the unused libraries and replaced the heavy ones with vanilla implementations:

- removed `moment.js` and used our implementation for the date formatting
- removed `ant`, `@mui`, `tailwind` and `react-bootstrap` and replaced the components we used from there with our own implementation based on `styled-components`
- setup the `TerserWebpack` plugin to enable `JavaScript` code minification

Our original bundle analyzer looked like this:
![initial-bundler-analyzer](examples/task_06/bundle-before-removal.png)

Our final bundle analyzer looks like this:
![initial-bundler-analyzer](examples/task_06/bundle-after-removal.png)

**We managed to reduce the `JavaScript` we ship to the browser by 30% from `1.15Mb` to `715.46KB`. Removing `chroma.js` or replacing `react-redux` with a more lightweight library.**

### 2. Optimized the images:

We have optimized both the images we load statically and the ones we load from the `API.

- changed the image resolution and size to the minimum one needed - in the case of the search bar image it went from `1920px` to `920px`
- converted them to `.webp` using an [online image converter](https://convertio.co/png-webp/)
- extend the `API Client` to fetch smaller images from the `API` - see the [image sizes they support here](https://www.themoviedb.org/talk/53c11d4ec3a3684cf4006400)
- try and specify the `height` and `width` of images when possible to reduce the `layout shift`
- added a [lazy loading library for images](https://www.npmjs.com/package/react-lazy-load-image-component)

### 3. Add Component Placeholders/Skeletons:

- here we want to display the same layout before the data arrives from the backend
- we selected components based on the `CLS` analysis from `Lighthouse` and created skeletons using `ChatGPT`
- you can use [libraries like this as an alternative](https://www.npmjs.com/package/react-loading-skeleton) but beware, they will increase your bundle size(in this case is only a few `kb` but in applications where performance is critical you might not be able to afford even that)

Movie Card Placeholder:
![movie-card-placeholder](examples/task_06/movie_card_placeholder.png)

And this is how we use it to handle the `loading` state:

```jsx
// Generate the 20 unique to render 20 skeletons with the same CSS dimesions as the real cards
const movieCardSkeletonList = Array.from({ length: 20 }, (_, i) => i + 1);

export default function MovieList({
  movieList,
  error,
  loading,
}: MovieListProps) {
  if (loading) {
    return (
      <MovieListContainer>
        <MovieCardListWrapper role="list" data-testid="movie-list">
          {movieCardSkeletonList.map((key: number) => (
            <MovieCardSkeleton key={key} />
          ))}
        </MovieCardListWrapper>
      </MovieListContainer>
    );
  }
  return (
    <MovieListContainer>
      {loading && (
        <LoadingIndicator
          aria-live="polite"
          aria-busy={loading}
          data-testid="main-movie-list-loading"
        />
      )}
      {!error && !loading && (
        <MovieCardListWrapper role="list" data-testid="movie-list">
          {movieList &&
            movieList.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
        </MovieCardListWrapper>
      )}
      {error && (
        <ErrorMessage aria-live="polite" data-testid="main-movie-list-error">
          {error.message}
        </ErrorMessage>
      )}
    </MovieListContainer>
  );
}
```

Simple Movie Card Placeholder:
![simple-movie-card-skeleton](examples/task_06/simple-card-skeleton.png)

### 4. Optimized our `server`:

- removed the `--no-etag` and `--no-compression` flags in our `npm run production` script which will enable `caching` - in a real-life scenario `Etags` are managed by our `CND`
- if you are not sure how `HTTP Caching` works, no worries, we will discuss that in the Fullstack Thinking section

Our final score is `96`:
![results-lighthouse-final](examples/task_06/score_end_of_action_item.png)

**You can probably get past 99% **if you **optimize** the fonts**, drastically reduce the CLS and optimize the server, but for an average app, everything above 90% is **considered good **enough**.\*\*\*\*

**🚀 [VIDEO SOLUTION - Getting above 90 scores in Lighthouse](https://www.loom.com/share/2516e21f16a24b0a92c3d97eb90c0827)**

</details>

---

<details closed>
<summary>CLICK ME! - 7. Walkthrough - Getting our Lighthouse score above 100/100 with Next.js 🚀</summary>

#### ⚠️ WARNING: This is a very difficult task. We provide minimum guidance and you will have to use the documentation to find and fix problems yourself. It is highly recommended if you already completed all the other tasks and you are ready for a Senior Challenge. ⚠️

We will move all our code to a fresh `Next.js` application. To make it work, we will have to make changes in some of our components to use the router provided by `Next`. Your final result should be and 100 Lighthouse score:

![examples/task_07/lighhouse_score_100.png](examples/task_07/lighhouse_score_100.png)

#### Server Side Rendering Knowledge Check

Before you start, try an answer the following questions quickly:

1. Which parts of the app can be `rendered statically`, `server-rendered` or have to be `dynamically rendered`
2. Which components can be tagged as `server components`? [Read more about how next uses React Server Components to decrease the bundle size here.](https://nextjs.org/docs/app/building-your-application/rendering/server-components)

#### Steps to Switch to `Next.js`

1. Create a fresh Next.js app. See the [Next CLI documentation here](https://nextjs.org/docs/pages/api-reference/create-next-app).

```bash
npx create-next-app@latest
```

2. Copy specific folders into the new app:

- `src/components` into `app/components`
- `src/store` into `app/store`
- `src/utils` into `app/utils`

3. [HARD] - Move the Pages:

- copy the content of the `MainPage` into the `app/page`
- copy the content of the `MoviePage` into a new dynamic page in `pages/movie/[id].tsx`

4. [HARD] - Install all the `npm` dependencies

- go through each component

5. [HARD] - Fix all of the import `errors`

- go through all the components and fix all the errors by correcting the imports

6. [HARD] - Fix the `state management`

- we rolled back to `React.Context` as it was a much easier implementation
- follow the [instructions here to setup the `Providers`](https://vercel.com/guides/react-context-state-management-nextjs)

7. [HARD] - Fix the `routing issues`

- use the `Link` component that `Next` provides instead of `React.Router`
- remove `useLocation` and use `useSearchParams` from `Next` instead of `react-router-dom`
- remove `react-router-dom` from `package.json` and fix all the missing imports with `Next` alternatives
- in `page.tsx` you can remove all the behavior of updated the search params on search for now

In `page.tsx` file, we commented out both the parameters update and the scroll into view:

```typescript
useEffect(() => {
  // get new movies
  getMovies(searchText);

  // clean suggestions
  setSuggestions([]);

  // update parameters
  // setSearchParams({ search: searchText, page: currentPage.toString() });

  // restore scroll to top
  // fieldRef.current?.scrollIntoView();
}, [currentPage, getMovies, searchText]);

useEffect(() => {
  // setSearchParams({ search: searchText, page: currentPage.toString() });
}, [searchText]);

function onSearchButtonClick() {
  setSuggestions([]);
  setCurrentPage(1);
  getMovies(searchText);
  //fieldRef.current?.scrollIntoView();
}
```

8. [HARD] - Setup `Styled Components`

- follow the [instructions for `styled-components` in Next here](https://nextjs.org/docs/app/building-your-application/styling/css-in-js#styled-components)

9. [HARD] - Fix the `Environment Variables`

- see the [next documentation for `.env` files here](https://nextjs.org/docs/pages/building-your-application/configuring/environment-variables)

10. [HARD] - Fix the Linter Errors

- Next's linter rules are stricter than ours - fix all of them or your build will not succeed
- run `npm run build` to check the build passes
- ignore or delete the test files - we will leave them out for time

11. [HARD] - Fix the static assets

- move our images from `src/assets` to `public/images` in the `Next` app
- updated the paths in our components to reference the new images

The above are only a few of the changes you will need to make to make the application work. Feel free to check our solution to go faster if you run into big roadblocks. Best of success!

</details>

---

### Next Steps 🚀

1. **Push your code** - As we are focused on `Web Performance` you can ignore failing tests. Keep in mind that is not a best practice for a `production` app.
2. **Look into your current code base** at work or in your project and apply what we have learned. Focus on:
   - `webpack configuration`
   - `performance analysis` and the `Core Web Vitals`

Take notes 📝 and ask yourself what would you do differently and how... 🤔 3. **Move on to the next part of Frontend Mastery** 💻

---

### Getting Help

If you have issues with the Action Item, you can ask for help in the [Community](https://www.skool.com/software-mastery) or in the [Weekly Coaching Calls](https://www.skool.com/software-mastery/calendar).

![software-mastery](examples/software_mastery_2024.png)
