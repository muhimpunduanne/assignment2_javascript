export const convertCtoF=(c)=>{
    const f=(c*9)/5+32;
    const feel=
    c > 30 ? "hot": c >= 15 ? "warm" :"cold";
    return`${c} C = ${f} F(${feel})`;
};