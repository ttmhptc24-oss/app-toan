import { useEffect, useState, useRef } from 'react'

const compliments = [
  "Ôi Gạo giỏi quá! Tiếp tục nhé! 🎉",
  "Xuất sắc! Gạo thông minh lắm! 🧠",
  "Tuyệt vời! Gạo học nhanh thế! ⚡",
  "Giỏi lắm! Cố gắng thêm đi! 💪",
  "Hoàn hảo! Gạo đúng là siêu sao! 🌟",
  "Chính xác! Gạo quá đỉnh! 🔥",
  "Đúng rồi! Gạo càng ngày càng giỏi! 📈",
  "Perfect! Gạo làm tốt lắm! 👍",
  "Bravo! Gạo thật xuất sắc! 👏",
  "Fantastic! Gạo học giỏi quá! ✨",
  "Wow! Gạo tính toán siêu tốc! ⚡",
  "Excellent! Gạo không thể tin được! 😲",
  "Amazing! Gạo làm được rồi! 🎊",
  "Incredible! Gạo thật tài năng! 💫",
  "Marvelous! Gạo quá thông minh! 🧮",
  "Outstanding! Gạo tiếp tục đi! 🚀",
  "Superb! Gạo đã tiến bộ rất nhiều! 📚",
  "Terrific! Gạo học rất chăm chỉ! 💖",
  "Brilliant! Gạo không ngừng cố gắng! 🌈",
  "Magnificent! Gạo xứng đáng được khen! 🏆"
]

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export default function Home() {
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)
  const [question, setQuestion] = useState('')
  const [visual, setVisual] = useState('')
  const [answer, setAnswer] = useState('')
  const [correct, setCorrect] = useState(null)
  const [resultText, setResultText] = useState('')
  const [compliment, setCompliment] = useState('')
  const [effect, setEffect] = useState('')
  const inputRef = useRef(null)

  function generateQuestion() {
    setResultText('')
    setCompliment('')
    setEffect('')
    setAnswer('')

    const op = Math.random() < 0.5 ? '+' : '-'
    if (op === '+') {
      const n1 = randInt(0, 9)
      const n2 = randInt(0, 9)
      setCorrect(n1 + n2)
      setQuestion(`${n1} + ${n2} = ?`)
      if (n1 + n2 <= 10) setVisual('🍎'.repeat(n1) + '   +   ' + '🍎'.repeat(n2))
      else setVisual(`${n1} + ${n2} quả táo`)
    } else {
      const n1 = randInt(2, 10)
      const n2 = randInt(1, n1)
      setCorrect(n1 - n2)
      setQuestion(`${n1} - ${n2} = ?`)
      if (n1 <= 10) setVisual('⭐'.repeat(n1) + ` - ${n2}`)
      else setVisual(`${n1} - ${n2} ngôi sao`)
    }

    setTimeout(() => inputRef.current?.focus(), 50)
  }

  useEffect(() => {
    generateQuestion()
  }, [])

  function pickCompliment() {
    return compliments[Math.floor(Math.random() * compliments.length)]
  }

  function checkAnswer() {
    const parsed = parseInt(answer, 10)
    if (Number.isNaN(parsed)) {
      alert('Vui lòng nhập một con số! 🔢')
      setAnswer('')
      inputRef.current?.focus()
      return
    }
    setTotal(t => t + 1)

    if (parsed === correct) {
      setScore(s => s + 1)
      setResultText(`✅ Chính xác! ${question.replace(' = ?', '')} = ${correct}`)
      const c = pickCompliment()
      setCompliment(c)
      // simple effect selection
      if (c.includes('🎉')) setEffect('✨ 🎊 🎈 🥳')
      else if (c.includes('🧠')) setEffect('⚡ 💡 🌟 🌈')
      else setEffect('🌟 ✨')

      // small celebration animation: toggle classes via state
      // After 2s, new question
      setTimeout(() => generateQuestion(), 2000)
    } else {
      setResultText(`💡 Ôi chưa đúng. ${question.replace(' = ?', '')} = ${correct}`)
      setCompliment('')
      setEffect('')
      setTimeout(() => generateQuestion(), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-pink-50 flex items-start justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6">
        <header className="bg-pink-200 rounded-md p-4 mb-4 text-center">
          <h1 className="text-3xl font-extrabold text-red-800">🐻 CÙNG GẠO HỌC TOÁN 🐻</h1>
        </header>

        <div className="bg-green-100 p-4 rounded-md mb-4 text-center">
          <div className="text-xl font-bold">🏆 ĐIỂM: {score}</div>
        </div>

        <div className="bg-yellow-50 p-6 rounded-md mb-4">
          <div className="text-lg font-bold text-red-700 mb-2">Câu hỏi toán học:</div>
          <div className="text-5xl font-bold text-orange-500 text-center py-4">{question}</div>
          <div className="emoji-grid text-center text-2xl text-green-700 mb-3">{visual}</div>

          <div className="flex items-center justify-center gap-3 mt-4">
            <label className="text-purple-700 font-semibold">Trả lời:</label>
            <input
              ref={inputRef}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              className="w-32 text-center text-2xl p-2 rounded border border-gray-300 bg-purple-50"
            />
          </div>

          <div className="flex justify-center gap-3 mt-6">
            <button onClick={checkAnswer} className="bg-green-500 text-white px-4 py-2 rounded font-bold">🎯 KIỂM TRA</button>
            <button onClick={generateQuestion} className="bg-blue-600 text-white px-4 py-2 rounded">🔄 Câu mới</button>
            <button onClick={() => alert(helpText)} className="bg-orange-400 text-white px-4 py-2 rounded">❓ Trợ giúp</button>
          </div>

          <div className="mt-4 p-3 bg-pink-50 rounded">
            <div className="text-lg" style={{color: resultText.includes('✅') ? '#008000' : '#FF0000'}}>{resultText}</div>
            <div className="mt-3 text-2xl font-semibold text-pink-600">{compliment}</div>
            <div className="text-xl text-orange-500 mt-2">{effect}</div>
          </div>
        </div>

        <footer className="text-center text-sm text-white bg-purple-300 p-3 rounded-md">Chương trình 'Cùng Gạo Học Toán' - Mỗi câu đúng là một lời khen!</footer>
      </div>
    </div>
  )
}

const helpText = `🐻 CÙNG GẠO HỌC TOÁN - HỆ THỐNG KHEN THƯỞNG 🐻\n\n📚 CÁCH CHƠI:\n1. Giải câu hỏi toán được đưa ra\n2. Nhập đáp án vào ô "Trả lời"\n3. Nhấn KIỂM TRA hoặc phím Enter\n4. Nhận kết quả và câu khen từ Gạo!\n\n🎯 MỤC TIÊU: Tạo động lực học tập qua lời khen tích cực!`;
