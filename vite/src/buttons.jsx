import react , { useState } from 'react'
function buttons() {
  const handleup = () =>{
        alert("Upper Case");
        newtext(text.toUpperCase());
        new2text(newtext);

        
      }
      const [text , new2text] = useState(0);
  return (
    <div>
      
      <button type="button" class="btn" onClick={handleup}>Upper Case</button>
      <button type="button" class="btn">Lower Case</button>
      <button type="button" class="btn">Base class</button>
      <button type="button" class="btn">Base class</button>
    </div>
  )
}
export default buttons;