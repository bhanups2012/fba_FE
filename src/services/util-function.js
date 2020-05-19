export const charReplaceSlaseToStar = (value) => {
    let returnValue;
    if (value) {
        returnValue =  value.replace(/[/]/g, "|");
        returnValue =  returnValue.replace(/[#]/g, "`");
        return returnValue;
    } else {
        return ''
    }

}

export const charReplaceStarToSlase = (value) => {
    if (value) {
        return value.replace(/[|]/g, "/")
    } else {
        return ''
    }
}