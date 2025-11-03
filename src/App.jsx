export default function App() {
  const firstName = "Cyrus"
  const secondName = "Opoku Nuamah"
  const hour = new Date().getUTCHours
  const greeting = hour >=12 ? 'Good afternoon' : "Good morning"

  return (
    <h1>Hello {greeting} {firstName} {secondName} </h1>
  )
}