import { useEffect, useState } from 'react'

export default function PromptBox({ prompt, number }) {
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (status !== 'copied') return
    const timer = setTimeout(() => setStatus(''), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt)
      setStatus('copied')
    } catch {
      setStatus('Copy failed. Select the prompt below to copy it.')
    }
  }

  return (
    <div className="prompt-box">
      <button
        type="button"
        onClick={copyPrompt}
        aria-label={`Copy prompt ${number}`}
        title={status === 'copied' ? 'Copied' : 'Copy'}
        className="prompt-copy"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === 'copied' ? (
            <path d="m5 12 4 4L19 6" />
          ) : (
            <>
              <rect x="8" y="8" width="12" height="13" rx="2" />
              <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" />
            </>
          )}
        </svg>
      </button>
      <pre><code>{prompt}</code></pre>
      <span role="status" className={status === 'copied' ? 'sr-only' : 'prompt-copy-status'}>
        {status === 'copied' ? 'Prompt copied.' : status}
      </span>
    </div>
  )
}
