const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');


module.exports = {
    mode: 'development',
    entry: './src/index.js',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'bundle.js',
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: ' Todo App',
            template: './src/template.html',
            filename: 'index.html'
        }),
    ],
    module: {
        rules: [
            {
                test:/\.css$/,
                use: ['style-loader','css-loader']
            }
        ]

    },
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'),
        },
        compress: true,
        port: 8000,
        hot: true,
        open: true,
        historyApiFallback: true,
    },
    devtool: 'eval-source-map',
    
};