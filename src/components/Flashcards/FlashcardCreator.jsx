import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Plus,
  Trash2,
  Image as ImageIcon,
  Mountain,
  Mic,
  Lock,
  Type,
} from "lucide-react";

export default function FlashcardCreator() {
  const { register, control } = useForm({
    defaultValues: {
      cards: [{ term: "", definition: "" }, { term: "", definition: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "cards",
  });

  const [activeCard, setActiveCard] = useState(0);

  return (
    <div className="min-h-screen bg-gray-800 text-white  py-10">
      <div className="mx-auto max-w-6xl space-y-6">

        {fields.map((field, index) => (
          <div
            key={field.id}
            onMouseDown={() => setActiveCard(index)}
            className="relative rounded-2xl bg-[#2f3553] px-6 py-8 pb-6"
            style={{ minHeight: "170px" }}
          >
            {/* Card number */}
            <div className="absolute left-6 top-2 text-gray-300 font-semibold">
              {index + 1}
            </div>

            {/* Floating action bar */}
            {activeCard === index && (
              <div
                onMouseDown={(e) => e.stopPropagation()}
                className="absolute top-2 left-1/2 -translate-x-1/2
                flex items-center gap-1 rounded-full bg-[#1b1f3b] px-3 py-2 shadow-lg"
              >
                <IconBtn><Type size={14} /></IconBtn>
                <IconBtn><Mountain size={14} /></IconBtn>
                <IconBtn><Mic size={14} /></IconBtn>
                <IconBtn locked><Lock size={14} /></IconBtn>
              </div>
            )}

            {/* Content */}
            <div className="ml-10 flex gap-6">
              {/* Term */}
              <div className="flex-1 top-10 relative">
                <input
                  {...register(`cards.${index}.term`)}
                  placeholder="Enter term"
                  className="w-full rounded-lg bg-[#141635] px-8 py-4
                  text-[15px] placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <p className="mt-2 text-xs text-gray-400">TERM</p>
              </div>

              {/* Definition */}
              <div className="flex-1 relative top-10">
                <input
                  {...register(`cards.${index}.definition`)}
                  placeholder="Enter definition"
                  className="w-full rounded-lg bg-[#141635] px-10 py-4
                  text-[15px] placeholder-gray-400
                  focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <p className="mt-2 text-xs text-gray-400">DEFINITION</p>
              </div>

              {/* Image + delete */}
              <div
                onMouseDown={(e) => e.stopPropagation()}
                className="flex flex-col gap-3"
              >
                <button
                  type="button"
                  className="flex h-16 w-16 flex-col items-center justify-center
                  rounded-lg border border-dashed border-gray-400 text-gray-300
                  hover:bg-white/5"
                >
                  <ImageIcon size={20} />
                  <span className="mt-1 text-xs">Image</span>
                </button>

                {index >= 2 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="flex h-16 w-16 items-center justify-center
                    rounded-lg hover:bg-red-600/20 text-red-400"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Add card */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => append({ term: "", definition: "" })}
            type="button"
            className="rounded-full bg-[#2f3553] px-10 py-4
            text-[15px] font-medium hover:bg-[#3a4170]"
          >
            Add a card
          </button>
        </div>

        {/* Bottom actions */}
        <div className="flex justify-end gap-6 pt-10">
          <button
            type="button"
            className="rounded-full bg-[#2f3553] px-10 py-4
            text-[15px] font-medium hover:bg-[#3a4170]"
          >
            Create
          </button>

          <button
            type="button"
            className="rounded-full bg-indigo-600 px-10 py-4
            text-[15px] font-medium hover:bg-indigo-500"
          >
            Create and practice
          </button>
        </div>

      </div>
    </div>
  );
}

/* Floating icon button */
function IconBtn({ children, locked }) {
  return (
    <button
      type="button"
      className={`flex h-7 w-7 items-center justify-center rounded-full
        ${locked
          ? "bg-yellow-400 text-black"
          : "bg-white/10 hover:bg-white/20"}`}
    >
      {children}
    </button>
  );
}