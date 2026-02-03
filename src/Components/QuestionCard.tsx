import React, { useState } from "react";

interface QuestionProps {
  title: string;
  children: React.ReactNode;
}

const QuestionCard = ({ title, children }: QuestionProps): JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white w-[620px] shadow-md rounded-xl pt-[24px] pb-[24px] px-[24px] mb-[32px] flex flex-col transition-all duration-300">
      {/* header (title + button) */}
      <div className="flex justify-between items-center">
        <h4 className="text-gray-700 font-medium">{title}</h4>

        {/* toggle button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
        >
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect
              x="1"
              y="1"
              width="28"
              height="28"
              rx="6"
              fill="none"
              stroke="#c59d5f"
              strokeWidth="2"
            />
            {isOpen ? (
              // علامت منفی (فقط خط افقی)
              <path
                d="M8 15h14"
                stroke="#c59d5f"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              // علامت مثبت (+)
              <path
                d="M15 8v14M8 15h14"
                stroke="#c59d5f"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* answer text */}
      {isOpen && (
        <p className="text-gray-500 mt-3 border-t pt-3 text-sm leading-relaxed">
           {children}
        </p>
      )}
    </div>
  );
};

export default QuestionCard;
