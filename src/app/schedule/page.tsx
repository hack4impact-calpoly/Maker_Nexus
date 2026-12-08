"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";

const classes = ["Woodshop Basics", "Intro to Ceramics", "Laser Cutting 101"];
const rooms = ["Woodshop", "Ceramics Studio", "Digital Fabrication Lab"];
const steps = ["Class", "Date", "Room", "Time", "Confirm"];
const inputStyle =
  "mt-4 w-full border-0 border-b border-stone-400 bg-transparent px-0 py-3 text-xl focus:border-emerald-800 focus:outline-none";
const buttonStyle =
  "bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

export default function SchedulePage() {
  const [step, setStep] = useState(-1);
  const [classTitle, setClassTitle] = useState("");
  const [date, setDate] = useState("");
  const [room, setRoom] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />
      <section className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">Class schedule</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">Schedule a workshop</h1>
        {step === -1 ? (
          <div className="mt-6">
            <p className="leading-7 text-stone-600">Choose a class, date, room, and time to preview your schedule.</p>
            <button className={`${buttonStyle} mt-8`} onClick={() => setStep(0)}>
              Schedule now
            </button>
          </div>
        ) : confirmed ? (
          <div className="mt-10" role="status">
            <h2 className="text-2xl font-semibold">Schedule confirmed</h2>
            <p className="mt-3 text-stone-600">This is a sample confirmation; your schedule is not stored.</p>
            <button
              className={`${buttonStyle} mt-6`}
              onClick={() => {
                setConfirmed(false);
                setClassTitle("");
                setDate("");
                setRoom("");
                setStart("");
                setEnd("");
                setStep(0);
              }}
            >
              Schedule another
            </button>
          </div>
        ) : (
          <div className="mt-10">
            <p className="text-sm font-medium text-stone-500" aria-live="polite">
              Step {step + 1} of {steps.length} · {steps[step]}
            </p>
            <div key={step} className="schedule-step mt-6">
              {step === 0 && (
                <>
                  <label htmlFor="class" className="text-2xl font-semibold">
                    Choose a class
                  </label>
                  <select
                    id="class"
                    value={classTitle}
                    className={inputStyle}
                    onChange={(e) => {
                      setClassTitle(e.target.value);
                      if (e.target.value) setStep(1);
                    }}
                  >
                    <option value="">Select a class</option>
                    {classes.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </>
              )}
              {step === 1 && (
                <>
                  <label htmlFor="date" className="text-2xl font-semibold">
                    Choose a date
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={date}
                    className={inputStyle}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (e.target.value) setStep(2);
                    }}
                  />
                </>
              )}
              {step === 2 && (
                <>
                  <label htmlFor="room" className="text-2xl font-semibold">
                    Choose a room
                  </label>
                  <select
                    id="room"
                    value={room}
                    className={inputStyle}
                    onChange={(e) => {
                      setRoom(e.target.value);
                      if (e.target.value) setStep(3);
                    }}
                  >
                    <option value="">Select a room</option>
                    {rooms.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </>
              )}
              {step === 3 && (
                <>
                  <h2 className="text-2xl font-semibold">Choose a time</h2>
                  <div className="mt-4 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="start" className="text-sm font-medium">
                        Start time
                      </label>
                      <input
                        id="start"
                        type="time"
                        value={start}
                        className={inputStyle}
                        onChange={(e) => setStart(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="end" className="text-sm font-medium">
                        End time
                      </label>
                      <input
                        id="end"
                        type="time"
                        value={end}
                        className={inputStyle}
                        onChange={(e) => {
                          const value = e.target.value;
                          setEnd(value);
                          if (start && value && value > start) setStep(4);
                        }}
                      />
                    </div>
                  </div>
                  {start && end && end <= start && (
                    <p className="mt-3 text-sm text-red-700">End time must be after start time.</p>
                  )}
                  {start && end && end > start && (
                    <button className={`${buttonStyle} mt-6`} onClick={() => setStep(4)}>
                      Review schedule
                    </button>
                  )}
                </>
              )}
              {step === 4 && (
                <>
                  <h2 className="text-2xl font-semibold">Review your schedule</h2>
                  <dl className="mt-6 divide-y divide-stone-200">
                    {[
                      ["Class", classTitle],
                      ["Date", date],
                      ["Room", room],
                      ["Start time", start],
                      ["End time", end],
                    ].map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-6 py-3">
                        <dt className="text-stone-600">{label}</dt>
                        <dd className="text-right font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button className={`${buttonStyle} mt-6`} onClick={() => setConfirmed(true)}>
                    Confirm schedule
                  </button>
                  <p className="mt-3 text-sm text-stone-500">This is a preview; schedules are not stored yet.</p>
                </>
              )}
            </div>
            <button
              className="mt-8 border-b border-stone-500 pb-1 text-sm font-medium text-stone-700 hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              onClick={() => setStep(step - 1)}
            >
              ← Back
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
