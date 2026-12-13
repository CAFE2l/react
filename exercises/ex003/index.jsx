const {useState, useEffect, useRef} = React

//state
export const OTPGenerator = () => {
  const [otp, setOtp] = usetState('');
  const [timeLeft,setTimeLeft] = useState(null);
  const intervalRef = useRef(null);
  // do the rest by yourself >D 
 
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1){
          clearInterval(intervalRef.current);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.curent);
  }, [timeLeft]);
}

//the click handler for countdown

function generateOTP(){
  const newOtp = String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
  setOtp(newOtp);
  setTimeLeft(timeLeft);
}

return(
  <div className="container">
  <h1 id="otp-title">OTP Generator</h1>
  <h2 id="otp-display">
    {otp || "Click 'Generate OTP' to get a code"}
  </h2>
    <p id="otp-timer" aria-live="polite"> {timeLeft === null  ? '' : timeLeft == 0 ? 'OTP expired. Click the button to generate a new OTP.' : `Expires in: ${timeLeft} seconds`}</p>
    <button id="generate-otp-button" onClick={generateOTP} disabled={timeLeft !== null && timeLeft > 0}> Generate OTP</button>
  </div>
);
