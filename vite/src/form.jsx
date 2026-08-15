import { useState } from 'react'

function Form() {
  const [text, setText] = useState('')
  const [color, setColor] = useState('black')

  const handleUp = () => {
    setText(text.toUpperCase())
  }

  const handleChange = (event) => {
    setText(event.target.value)
  }
  const handledown = () => {
    setText(text.toLowerCase())
  }
  const handleclr = () => {
    setText('')
  }
  const handlecopy = () => {
    navigator.clipboard.writeText(text)
  }
  const handlerem = () => {
    let newText = text.split(/[ ]+/)
    setText(newText.join(' '))
  }
  const handlecount = () => {
    let words = text.split(' ')
    let wordCount = words.filter((word) => word !== '').length
    alert(`Word Count: ${wordCount}`)
  }
  const handlecountch = () => {
    let charCount = text.length
    alert(`Character Count: ${charCount}`)
  }
  const handlecounttime = () => {
    let words = text.split(' ')
    let wordCount = words.filter((word) => word !== '').length
    let readingTime = (wordCount / 200).toFixed(2)
    alert(`Estimated Reading Time: ${readingTime} minutes`)

  }
  const handlecountdup = () => {
    let words = text.split(' ')
    let uniqueWords = [...new Set(words)]
    setText(uniqueWords.join(' '))
  }
  const handlechangecolor = () => {
    const colors = ['red', 'blue', 'green', 'purple', 'pink']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    setColor(randomColor)
  }
  const handlesave = () => {
    const file = new Blob([text], { type: 'text/plain' })
    const link = document.createElement('a')

    link.href = URL.createObjectURL(file)
    link.download = 'text-file.txt'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  return (
    <div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Write your notes here
        </label>

        <textarea
          className="form-control"
          id="exampleFormControlTextarea1"
          rows="10"
          value={text}
          onChange={handleChange}
          style={{ color }}
        />
      </div>

      <button type="button" className="btn" onClick={handleUp}>
        Upper Case
      </button>
      <button type="button" className="btn" onClick={handledown}> Lowercase </button>
      <button type="button" className="btn" onClick={handleclr}>Clear</button>
      <button type="button" className="btn" onClick={handlecopy}>Copy</button>
      <button type="button" className="btn" onClick={handlerem}>Remove extra space</button>
      <button type="button" className="btn" onClick={handlecount}>Word Count</button>
      <button type="button" className="btn" onClick={handlecountch}>Character count</button>
      <button type="button" className="btn" onClick={handlecounttime}>Reading Time</button>
      <button type="button" className="btn" onClick={handlecountdup}>Remove duplicate words</button>
      <button type="button" className="btn" onClick={handlechangecolor}>Color Changer</button>
      <button type="button" className="btn" onClick={handlesave}>Save</button>  

    </div>
  )
}

export default Form
