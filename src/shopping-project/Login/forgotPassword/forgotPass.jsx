// import { useState } from "react";

// export function ForgotPasswordComponent({onBackToLogin}){

//     const [email, setEmail] = useState("");
//     const [message, setMessage] = useState("");
    
    
//     const handleSubmit = (e) => {
//         e.preventDefault();
        

//     if(email){
//         setMessage(`Password reset link is sent to  ${email}`);
//         setEmail("");
//     }else{
//           setMessage("Please enter ur email");
//     }

// }
//     return(

//         <div className="container-fluid">

//            <form className="" onSubmit={handleSubmit}>
//               <h5>Forgot Password</h5>

//                <p>Enter your email to reset passwor</p>


//               <div>
//                 <dl>
//                     <dt>Email Address</dt>
//                     <dd><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/></dd>
//                 </dl>

//                 <div>
//                     <button type="submit">Send Reset Link</button>

//                     <span onClick={onBackToLogin}>Back to Login</span>
//                 </div>
//               </div>


//            </form>
//         </div>
//     )
// }




// forgotPassword.jsx
import { useState } from "react";
import axios from "axios";

export function ForgotPasswordComponent({ onBackToLogin }) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: email, 2: OTP, 3: new password

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://127.0.0.1:5231/forgot-password", { 
        email: email.trim().toLowerCase() 
      });
      
      setMessage(response.data.message + (response.data.debugOtp ? ` - OTP: ${response.data.debugOtp}` : ''));
      setStep(2); // Move to OTP verification step
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.post("http://127.0.0.1:5231/verify-reset-otp", { 
        email: email.trim().toLowerCase(), 
        otp 
      });
      
      setMessage(response.data.message);
      setStep(3); // Move to password reset step
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to verify OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    // Validation
    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match");
      setIsLoading(false);
      return;
    }

    if (newPassword.length < 6) {
      setMessage("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:5231/reset-password", {
        email: email.trim().toLowerCase(),
        otp,
        newPassword
      });
      
      setMessage(response.data.message);
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        onBackToLogin();
      }, 2000);
      
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to reset password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="p-4 border rounded bg-light shadow">
            <h5 className="text-center mb-3">Forgot Password</h5>

            {step === 1 && (
              <form onSubmit={handleSendOTP}>
                <p className="text-muted">Enter your registered email to reset password</p>
                
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control"
                    id="email"
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="Enter your email"
                  />
                </div>
                
                <div className="d-flex justify-content-between">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={onBackToLogin}
                    disabled={isLoading}
                  >
                    Back to Login
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-warning"
                    disabled={isLoading || !email}
                  >
                    {isLoading ? "Sending..." : "Send OTP"}
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleVerifyOTP}>
                <p className="text-muted">Enter the OTP sent to <strong>{email}</strong></p>
                
                <div className="mb-3">
                  <label htmlFor="otp" className="form-label">OTP Code</label>
                  <input 
                    type="text" 
                    className="form-control"
                    id="otp"
                    value={otp} 
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    maxLength={6}
                    required
                    placeholder="Enter 6-digit OTP"
                  />
                </div>
                
                <div className="d-flex justify-content-between">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setStep(1)}
                    disabled={isLoading}
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-warning"
                    disabled={isLoading || otp.length !== 6}
                  >
                    {isLoading ? "Verifying..." : "Verify OTP"}
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <form onSubmit={handleResetPassword}>
                <p className="text-muted">Set your new password</p>
                
                <div className="mb-3">
                  <label htmlFor="newPassword" className="form-label">New Password</label>
                  <input 
                    type="password" 
                    className="form-control"
                    id="newPassword"
                    value={newPassword} 
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="Enter new password"
                    minLength={6}
                  />
                </div>
                
                <div className="mb-3">
                  <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
                  <input 
                    type="password" 
                    className="form-control"
                    id="confirmPassword"
                    value={confirmPassword} 
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="Confirm new password"
                    minLength={6}
                  />
                </div>
                
                <div className="d-flex justify-content-between">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setStep(2)}
                    disabled={isLoading}
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-warning"
                    disabled={isLoading || !newPassword || !confirmPassword}
                  >
                    {isLoading ? "Resetting..." : "Reset Password"}
                  </button>
                </div>
              </form>
            )}

            {message && (
              <div className={`alert ${message.includes('success') || message.includes('OTP') ? 'alert-success' : 'alert-danger'} mt-3`}>
                {message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}