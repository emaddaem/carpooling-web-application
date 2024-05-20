export const tokensDark = {
    primary: {
        100: "#cfcfd2",
        200: "#a0a0a5",
        300: "#707077",
        400: "#41414a",
        500: "#11111d",
        600: "#0e0e17",
        700: "#0a0a11",
        800: "#07070c",
        900: "#030306"
    },
    secondary: {
        100: "#ffffff",
        200: "#fefefe",
        300: "#fefefe",
        400: "#fdfdfd",
        500: "#fdfdfd",
        600: "#cacaca",
        700: "#989898",
        800: "#656565",
        900: "#333333"
    },
    grey: {
        100: "#e6e6e9",
        200: "#cccdd3",
        300: "#b3b3bd",
        400: "#999aa7",
        500: "#808191",
        600: "#666774",
        700: "#4d4d57",
        800: "#33343a",
        900: "#1a1a1d"
    }
};

function reverseTokens(tokensDark) {
    const reversedTokens = {}
    Object.entries(tokensDark).forEach(([key, value]) => {
        const keys = Object.keys(value);
        const values = Object.values(value);
        const length = keys.length;
        const reverseObj = {};
        for (let i = 0; i < length; i++) {
            reverseObj[keys[i]] = values[length - i - 1];
        }
        reversedTokens[key] = reverseObj;
    })
    return reversedTokens;
};

export const tokensLight = reverseTokens(tokensDark);

export const themeSettings = (mode) => {
    return {
        palette : {
            mode: mode,
            ...(mode === 'dark' ?
                {
                    primary: {
                        ...tokensDark.primary,
                        main: '#0b0b10',   // Il est important d'ajouter 'main' proprieté
                        secMain: '#131316'
                    },
                    secondary: {
                        ...tokensDark.secondary,
                        main: tokensDark.secondary[500]
                    },
                    grey: {
                        ...tokensDark.grey,
                        main: tokensDark.grey[500]
                    },
                    background: {
                        default: '#0b0b10'
                    }
                } : {
                    primary: {
                        ...tokensLight.primary,
                        main: tokensLight.primary[500],
                    },
                    secondary: {
                        ...tokensLight.secondary,
                        main: tokensLight.secondary[500]
                    },
                    grey: {
                        ...tokensLight.grey,
                        main: tokensLight.grey[500],
                    },
                    background: {
                        default: tokensLight.grey[900]
                    }
                }
            )
        },
        typography: {
            fontFamily: ['Inter', 'sans-serif'].join(','),
            fontSize: 12,
            h1: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 40
            },
            h2: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 32
            },
            h3: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 24
            },
            h4: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 20
            },
            h5: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 16
            },
            h6: {
                fontFamily: ['Inter', 'sans-serif'].join(','),
                fontSize: 14
            }
        }
    }
}; 