import './index.css'

function App() {
  return (
    // Atribut href mengarah ke file di dalam folder 'public'
    // Atribut download akan memaksa browser untuk mengunduh file tersebut
    <a href="/installer.zip" download className="download-btn">
      Download
    </a>
  )
}

export default App
