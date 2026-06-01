import { useRef, useState } from 'react'
import { TEAM } from '../../data/team'

// An inline form that appears at the bottom of a column.
// The manager types a task directly here — no pop-up window.
// It also supports attaching a photo and a voice note.
export default function AddTaskRow({ status, onAdd, onCancel }) {
  const [title, setTitle] = useState('')
  const [assignee, setAssignee] = useState(TEAM[0].id)
  const [priority, setPriority] = useState('Medium')
  const [due, setDue] = useState('')

  // Attachments (kept in memory as data URLs for this prototype).
  const [photo, setPhoto] = useState(null)
  const [audio, setAudio] = useState(null)

  // Voice recording state.
  const [recording, setRecording] = useState(false)
  const [micError, setMicError] = useState('')
  const recorderRef = useRef(null)
  const chunksRef = useRef([])

  // Turn any chosen file into a data URL we can store and preview.
  function fileToDataUrl(file, setter) {
    const reader = new FileReader()
    reader.onload = () => setter(reader.result)
    reader.readAsDataURL(file)
  }

  function handlePhoto(e) {
    const file = e.target.files?.[0]
    if (file) fileToDataUrl(file, setPhoto)
  }

  function handleAudioUpload(e) {
    const file = e.target.files?.[0]
    if (file) fileToDataUrl(file, setAudio)
  }

  // Start recording from the microphone.
  async function startRecording() {
    setMicError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      chunksRef.current = []
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data)
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        fileToDataUrl(blob, setAudio)
        stream.getTracks().forEach((t) => t.stop())
      }
      recorder.start()
      recorderRef.current = recorder
      setRecording(true)
    } catch {
      setMicError('Could not access the microphone. You can upload an audio file instead.')
    }
  }

  function stopRecording() {
    recorderRef.current?.stop()
    setRecording(false)
  }

  function submit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({
      title: title.trim(),
      assignee,
      priority,
      due: due || '2026-06-30',
      status,
      photo,
      audio,
    })
    setTitle('')
    setDue('')
    setPhoto(null)
    setAudio(null)
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-indigo-200 bg-indigo-50/50 p-2 space-y-2">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title..."
        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
      />
      <div className="grid grid-cols-2 gap-2">
        <select
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          className="rounded-md border border-slate-300 px-2 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
        >
          {TEAM.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="rounded-md border border-slate-300 px-2 py-1.5 text-xs focus:border-indigo-500 focus:outline-none"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>
      <input
        type="date"
        value={due}
        onChange={(e) => setDue(e.target.value)}
        className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-xs text-slate-600 focus:border-indigo-500 focus:outline-none"
      />

      {/* Photo attachment */}
      <div className="rounded-md border border-slate-200 bg-white p-2">
        {photo ? (
          <div className="flex items-center gap-2">
            <img src={photo} alt="task" className="h-12 w-12 rounded object-cover" />
            <button
              type="button"
              onClick={() => setPhoto(null)}
              className="text-xs font-medium text-red-600 hover:underline"
            >
              Remove photo
            </button>
          </div>
        ) : (
          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600 hover:text-indigo-600">
            <span>📷 Add photo</span>
            <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" />
          </label>
        )}
      </div>

      {/* Voice note attachment */}
      <div className="rounded-md border border-slate-200 bg-white p-2 space-y-2">
        {audio ? (
          <div className="space-y-1">
            <audio src={audio} controls className="h-8 w-full" />
            <button
              type="button"
              onClick={() => setAudio(null)}
              className="text-xs font-medium text-red-600 hover:underline"
            >
              Remove voice note
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            {recording ? (
              <button
                type="button"
                onClick={stopRecording}
                className="flex items-center gap-1 text-red-600"
              >
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600" />
                Stop recording
              </button>
            ) : (
              <button
                type="button"
                onClick={startRecording}
                className="text-slate-600 hover:text-indigo-600"
              >
                🎤 Record voice note
              </button>
            )}
            <label className="cursor-pointer text-slate-600 hover:text-indigo-600">
              ⬆️ Upload audio
              <input type="file" accept="audio/*" onChange={handleAudioUpload} className="hidden" />
            </label>
          </div>
        )}
        {micError && <p className="text-[11px] text-red-500">{micError}</p>}
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
        >
          Add task
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
