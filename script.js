function appendValue(value)
{
    document.getElementById("result").value += value;
}

function clearDisplay()
{
    document.getElementById("result").value = "";
}

function deleteLast()
{
    let display = document.getElementById("result");

    display.value = display.value.slice(0,-1);
}

function calculate()
{
    let display = document.getElementById("result");

    try
    {
        display.value = eval(display.value);
    }
    catch
    {
        display.value = "Error";
    }
}