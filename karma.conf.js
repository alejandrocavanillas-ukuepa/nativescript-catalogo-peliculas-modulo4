module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],

    files: [
      'src/tests/leer-ahora.reducer.spec.ts'
    ],

    preprocessors: {
      'src/tests/leer-ahora.reducer.spec.ts': ['webpack']
    },

    webpack: {
      mode: 'development',
      resolve: {
        extensions: ['.ts', '.js']
      },
      module: {
        rules: [
          {
            test: /\.ts$/,
            loader: 'ts-loader',
            options: {
              transpileOnly: true,
              compilerOptions: {
                target: 'ES2020',
                module: 'esnext',
                moduleResolution: 'bundler',
                experimentalDecorators: true,
                types: ['jasmine', 'node']
              }
            }
          }
        ]
      }
    },

    reporters: ['progress', 'junit'],

    junitReporter: {
      outputDir: 'test-reports',
      outputFile: 'junit-results.xml',
      useBrowserName: false
    },

    browsers: ['ChromeHeadless'],
    singleRun: true
  });
};