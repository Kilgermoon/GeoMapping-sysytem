module.exports = {
     webpack: {
       configure: (webpackConfig) => {
         const cssRule = webpackConfig.module.rules.find(
           (rule) =>
             rule.test &&
             rule.test.toString().includes(".css") &&
             rule.use &&
             rule.use.some((loader) => loader.loader && loader.loader.includes("css-loader"))
         );
         if (cssRule) {
           cssRule.exclude = [/node_modules\/leaflet/];
           webpackConfig.module.rules.push({
             test: /\.css$/,
             include: [/node_modules\/leaflet/],
             use: ["style-loader", "css-loader"],
           });
         }
         return webpackConfig;
       },
     },
   };