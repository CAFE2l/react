const {useState, useEffect, useRef} = React


export const OTPgenerator= () => {
  const[otp, setOtp] = useState('');
  const[timeLeft, setTimeLeft] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (timeLeft === null || tiemLeft <= 0 ) return;
  itnervalRef.current = setInterval(() => {
      if (current<=1){
        clearInterval(intervalRef.current);
        return 0;
      }
    return current - 1;
    })
  }, 1000);
  return ()=>clearInterval(intervalRef.current);

}, [timeLeft]);


function generateOTP(){
  const netOTP = String.(Math.floor(Math.random()*1000000)).padStart(6, '0');
  setOtp(netOTP);
  setTimeLeft(5);
}
