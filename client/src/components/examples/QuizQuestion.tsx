import { useState } from 'react'
import QuizQuestion from '../QuizQuestion'

export default function QuizQuestionExample() {
  const [selected, setSelected] = useState<string>()

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <QuizQuestion
        question="주로 어떤 부위가 뻐근하거나 아프신가요?"
        options={[
          { value: "neck", label: "목·어깨", icon: "🤷‍♂️" },
          { value: "back", label: "허리", icon: "🧍" },
          { value: "knee", label: "무릎", icon: "🦵" },
          { value: "wrist", label: "손목", icon: "✋" },
        ]}
        onSelect={(value) => {
          setSelected(value)
          console.log('Selected:', value)
        }}
        selectedValue={selected}
      />
    </div>
  )
}
