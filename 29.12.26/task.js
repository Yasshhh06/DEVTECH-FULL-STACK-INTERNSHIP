function addValue(value)
{
    document.getElementById("display").value+=value;
}
function clearDisplay()
{
    document.getElementById("display").value="";
}
function calculate()
{
    let display=document.getElementById("display");
    try{
        if(!/^[0-9+\-*/.]+$/.test(display.value))
        {
            throw new Error("Invalid");
        }
        let result=eval(display.value);
        if(!Number.isFinite(result))
        {
            throw new Error("Invalid");
        }
        display.value=result;
    }
    catch
    {
        display.value="Error"
    }
}
