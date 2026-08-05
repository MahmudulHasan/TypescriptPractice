enum tColors {
    Red = "Red",
    Green = "Green",
    Blue = "Blue"
}

type teeShirt = {  
    size: number;
    color: tColors;
};

const myShirt1: teeShirt = {
    size: 42,
    color: tColors.Green
};

const myShirt2: teeShirt = {
    size: 38,
    color: tColors.Red
};

const myShirt3: teeShirt = {
    size: 40,
    color: tColors.Blue
};