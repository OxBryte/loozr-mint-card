import { extendTheme } from '@chakra-ui/react';

// const styles = {
//     global: (props) => ({
//         body: {
//             bg: '#0C0F15',
//             color: '#fff',
//         },
//         // ... other global styles ...
//     }),
// };

const styles = extendTheme({
    styles: {
        global: {
            // styles for the `body`
            body: {
                bg: '#0C0F15',
                color: '#fff',
            },
        },
    },
})


const colors = {
    brand: {
        100: '#0C0F15',
        200: '#11151D',
        300: '#536079',
        400: '#424249',
        500: '#9EAAC0',
        600: '#141922',
        700: '#8369F4',
        // 800: '#002B79',
        // 900: '#84848A',
    },
};

const fonts = {
    heading: `'Poppins', sans-serif`,
    body: `'Poppins', sans-serif`,
};

const components = {
    Button: {

    },
};

// const config = {
//     initialColorMode: 'light',
//     useSystemColorMode: false,
// };

const theme = extendTheme({
    styles,
    colors,
    fonts,
    components,
    initialColorMode: 'light', // Moved outside of config
    useSystemColorMode: false, // Moved outside of config
});

export default theme;
