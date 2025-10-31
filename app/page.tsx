export default function Home() {
  return (
    <div className="font-['Courier_New',monospace] bg-[#f5f5f5] py-10 px-5 text-[#333]">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="text-center mb-[50px] bg-white p-[30px] border-[3px] border-solid border-[#333]">
          <h1 className="text-4xl mb-2.5 font-bold">Fillora.in - User Flow Wireframe</h1>
          <p className="text-base text-[#666]">&quot;Because Forms Shouldn&apos;t Be This Hard&quot;</p>
          <p className="mt-2.5 text-xs">Mobile App Wireframe | Screen Size: 375 x 812 px</p>
        </div>

        {/* Wireframe Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-10 relative">
          
          {/* Screen 1: Home/Welcome */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">1</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">HOME / WELCOME SCREEN</div>
            <div className="min-h-[500px] p-5">
              <div className="text-center text-2xl font-bold my-[30px_0_10px] p-[15px] border-2 border-dashed border-[#333]">[FILLORA.IN]</div>
              <div className="text-center text-xs mb-10 p-2.5 border border-solid border-[#999]">&quot;Because Forms Shouldn&apos;t Be This Hard&quot;</div>
              
              <div className="w-[120px] h-[120px] my-[30px] mx-auto border-[3px] border-solid border-[#333] rounded-full flex items-center justify-center text-sm text-center bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#f0f0f0_10px,#f0f0f0_20px)]">[MICROPHONE<br/>ICON]</div>
              
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Get Started]</div>
              
              <div className="flex justify-center gap-2.5 my-5">
                <div className="py-2 px-[15px] border-2 border-solid border-[#333] text-[11px]">[English]</div>
                <div className="py-2 px-[15px] border-2 border-solid border-[#333] text-[11px]">[Hindi]</div>
                <div className="py-2 px-[15px] border-2 border-solid border-[#333] text-[11px]">[Tamil]</div>
              </div>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">Tap microphone to speak or select language</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">Voice-first interface for accessibility</div>
          </div>

          {/* Screen 2: Document Upload */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">2</div>
            <div className="absolute top-[25px] left-[25px] text-xl cursor-pointer">←</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">UPLOAD DOCUMENT</div>
            <div className="min-h-[500px] p-5">
              <div className="border-[3px] border-dashed border-[#333] min-h-[250px] my-5 flex items-center justify-center relative">
                <div className="absolute w-5 h-5 border-[3px] border-solid border-[#333] top-2.5 left-2.5 border-r-0 border-b-0"></div>
                <div className="absolute w-5 h-5 border-[3px] border-solid border-[#333] top-2.5 right-2.5 border-l-0 border-b-0"></div>
                <div className="absolute w-5 h-5 border-[3px] border-solid border-[#333] bottom-2.5 left-2.5 border-r-0 border-t-0"></div>
                <div className="absolute w-5 h-5 border-[3px] border-solid border-[#333] bottom-2.5 right-2.5 border-l-0 border-t-0"></div>
                
                <div className="rounded-[10px] w-[200px] h-[200px] border-[3px] border-solid border-[#333] flex items-center justify-center text-sm text-center bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#f0f0f0_10px,#f0f0f0_20px)]">[CAMERA<br/>ICON]</div>
              </div>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">📸 Position document within frame</div>
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">💡 Ensure good lighting</div>
              
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Upload Aadhaar/ID]</div>
              <div className="text-center mt-2.5 text-xs underline">Choose from Gallery</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">AI-powered document scanning with guidance</div>
          </div>

          {/* Screen 3: Processing */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">3</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">PROCESSING</div>
            <div className="min-h-[500px] p-5">
              <div className="w-[120px] h-[120px] my-[30px] mx-auto border-[3px] border-solid border-[#333] rounded-full flex items-center justify-center text-sm text-center bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#f0f0f0_10px,#f0f0f0_20px)]">[LOADING<br/>SPINNER]<br/>75%</div>
              
              <div className="w-full h-[30px] border-2 border-solid border-[#333] my-5 relative bg-white">
                <div className="h-full w-[70%] bg-[repeating-linear-gradient(90deg,#333,#333_5px,transparent_5px,transparent_10px)]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-xs">Analyzing document...</div>
              </div>
              
              <ul className="list-none p-5 border-2 border-solid border-[#333] my-5">
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☑_'] before:text-base before:mr-2">Reading your document</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['◉_'] before:text-base before:mr-2">Extracting information</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☐_'] before:text-base before:mr-2">Validating data</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☐_'] before:text-base before:mr-2">Matching to form fields</li>
              </ul>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">⏱️ This will take just 10 seconds</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">Real-time progress feedback to user</div>
          </div>

          {/* Screen 4: Verify Information */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">4</div>
            <div className="absolute top-[25px] left-[25px] text-xl cursor-pointer">←</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">VERIFY INFORMATION</div>
            <div className="min-h-[500px] p-5">
              <div className="p-[15px] border-2 border-solid border-[#333] my-[15px] text-xs bg-white relative">
                <label className="block text-[10px] mb-1.25 font-bold">NAME</label>
                <span className="text-[#333]">John Doe</span>
                <span className="absolute right-[15px] top-1/2 -translate-y-1/2 text-lg">✓</span>
              </div>
              
              <div className="p-[15px] border-2 border-solid border-[#333] my-[15px] text-xs bg-white relative">
                <label className="block text-[10px] mb-1.25 font-bold">DATE OF BIRTH</label>
                <span className="text-[#333]">15/08/1990</span>
                <span className="absolute right-[15px] top-1/2 -translate-y-1/2 text-lg">✓</span>
              </div>
              
              <div className="p-[15px] border-2 border-solid border-[#333] my-[15px] text-xs bg-white relative">
                <label className="block text-[10px] mb-1.25 font-bold">AADHAAR NUMBER</label>
                <span className="text-[#333]">XXXX XXXX 1234</span>
                <span className="absolute right-[15px] top-1/2 -translate-y-1/2 text-lg">✏️</span>
              </div>
              
              <div className="p-[15px] border-2 border-solid border-[#333] my-[15px] text-xs bg-white relative">
                <label className="block text-[10px] mb-1.25 font-bold">ADDRESS</label>
                <span className="text-[#333]">123 Main Street, City - 700001</span>
                <span className="absolute right-[15px] top-1/2 -translate-y-1/2 text-lg">✓</span>
              </div>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">🤖 AI asks: &quot;Is everything correct?&quot;</div>
              
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Confirm & Proceed]</div>
              <div className="text-center mt-2.5 text-xs underline">Edit Information</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">User validates AI-extracted data</div>
          </div>

          {/* Screen 5: Form Filling */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">5</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">FILLING FORM</div>
            <div className="min-h-[500px] p-5">
              <div className="w-full h-[30px] border-2 border-solid border-[#333] my-5 relative bg-white">
                <div className="h-full w-[70%] bg-[repeating-linear-gradient(90deg,#333,#333_5px,transparent_5px,transparent_10px)]"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-xs">70% Complete</div>
              </div>
              
              <div className="grid grid-cols-2 gap-2.5 my-5">
                <div className="border-2 border-solid border-[#333] p-5 min-h-[200px] text-[11px] text-center bg-[repeating-linear-gradient(0deg,transparent,transparent_20px,#f9f9f9_20px,#f9f9f9_40px)]">
                  <strong>[WEB FORM]</strong><br/><br/>
                  Field 1: ___<br/>
                  Field 2: ___<br/>
                  Field 3: ___<br/>
                  Field 4: ___
                </div>
                <div className="border-2 border-solid border-[#333] p-5 min-h-[200px] text-[11px] text-center bg-[repeating-linear-gradient(0deg,transparent,transparent_20px,#f9f9f9_20px,#f9f9f9_40px)]">
                  <strong>[AI CHAT]</strong><br/><br/>
                  💬 &quot;Filling your<br/>father&apos;s name<br/>now...&quot;<br/><br/>
                  💬 &quot;Almost done!&quot;
                </div>
              </div>
              
              <ul className="list-none p-5 border-2 border-solid border-[#333] my-5">
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☑_'] before:text-base before:mr-2">Name</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☑_'] before:text-base before:mr-2">Date of Birth</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☑_'] before:text-base before:mr-2">Address</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['◉_'] before:text-base before:mr-2">Father&apos;s Name</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☐_'] before:text-base before:mr-2">Phone Number</li>
                <li className="p-2.5 my-2 border-b border-dashed border-[#999] text-xs before:content-['☐_'] before:text-base before:mr-2">Email</li>
              </ul>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">🎯 AI is auto-filling fields for you</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">Real-time form filling with AI guidance</div>
          </div>

          {/* Screen 6: Success */}
          <div className="bg-white border-[3px] border-solid border-[#333] rounded-[30px] p-5 relative shadow-[0_4px_6px_rgba(0,0,0,0.1)] mb-[50px]">
            <div className="absolute -top-5 left-5 bg-[#333] text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl">6</div>
            <div className="text-center p-[15px] border-b-2 border-solid border-[#333] mb-5 font-bold text-sm">SUCCESS</div>
            <div className="min-h-[500px] p-5">
              <div className="w-[150px] h-[150px] my-[40px_auto_20px] border-4 border-solid border-[#333] rounded-full flex items-center justify-center text-[80px]">✓</div>
              
              <div className="text-center text-lg font-bold my-5">
                Form Submitted<br/>Successfully!
              </div>
              
              <div className="border-2 border-solid border-[#333] p-5 my-5 text-left text-xs">
                <div className="my-2 py-1.25 border-b border-dashed border-[#ccc]"><strong>⏰ Time Saved:</strong> 27 minutes</div>
                <div className="my-2 py-1.25 border-b border-dashed border-[#ccc]"><strong>✓ Accuracy:</strong> 95%</div>
                <div className="my-2 py-1.25 border-b border-dashed border-[#ccc]"><strong>📋 Forms This Month:</strong> 3</div>
              </div>
              
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Download Receipt]</div>
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Set Reminder]</div>
              <div className="py-[15px] px-[30px] border-[3px] border-solid border-[#333] text-center my-5 mx-auto cursor-pointer font-bold bg-white max-w-[200px]">[Return Home]</div>
              
              <div className="text-center text-[11px] text-[#666] my-2.5 p-2 border border-solid border-[#ddd]">🎉 Congratulations! Well done!</div>
            </div>
            <div className="absolute -bottom-10 left-0 right-0 text-center text-xs text-[#666] italic">Celebration screen with next actions</div>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center mt-[60px] p-[30px] border-2 border-solid border-[#333] bg-white">
          <h3 className="mb-[15px]">Key Features</h3>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 text-left text-xs">
            <div>
              <strong>🧠 Persistent Memory</strong><br/>
              Remembers user info across sessions
            </div>
            <div>
              <strong>❤️ Emotional Intelligence</strong><br/>
              Detects frustration, adjusts pace
            </div>
            <div>
              <strong>🗣️ Voice-First</strong><br/>
              10+ Indian languages supported
            </div>
            <div>
              <strong>🤝 Community Help</strong><br/>
              Connect with local volunteers
            </div>
            <div>
              <strong>🎯 Proactive Assistant</strong><br/>
              Suggests relevant schemes
            </div>
            <div>
              <strong>🔒 Privacy First</strong><br/>
              End-to-end encryption
            </div>
          </div>
        </div>

        {/* Print Instructions */}
        <div className="text-center mt-[30px] p-5 bg-[#fffbea] border-2 border-dashed border-[#f59e0b]">
          <strong>📄 To Save as PDF:</strong> Press Ctrl+P (Windows) or Cmd+P (Mac), then select &quot;Save as PDF&quot;
        </div>

      </div>
    </div>
  );
}
