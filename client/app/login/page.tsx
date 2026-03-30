"use client"

import { Suspense, useState, useRef, useEffect, useCallback } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Lock, Mail, Loader2, ArrowRight, ShieldCheck, Mic, CheckCircle2, Volume2, ThumbsUp, Eye, EyeOff, Camera, ChevronLeft, Hexagon, GraduationCap, Lightbulb, Atom, Globe, BookOpen, Search, Smartphone, QrCode } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

// ──────────────────────────────────────────────
// Educational Network Diagram Background
// ──────────────────────────────────────────────
function AnimatedBackground() {
    const [mounted, setMounted] = useState(false)
    useEffect(() => setMounted(true), [])

    if (!mounted) return null

    const nodes = [
        { id: 1, Icon: GraduationCap, x: 60, y: 15, size: 120 },
        { id: 2, Icon: Lightbulb, x: 90, y: 20, size: 80 },
        { id: 3, Icon: Atom, x: 80, y: 40, size: 90 },
        { id: 4, Icon: Globe, x: 10, y: 65, size: 100 },
        { id: 5, Icon: BookOpen, x: 18, y: 88, size: 130 },
        { id: 6, Icon: Search, x: 50, y: 95, size: 110 },
    ]

    const connections = [
        { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 4, to: 5 }, { from: 5, to: 6 }
    ]

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#FAFAF5]">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-5" />
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-olive-50/50 rounded-full blur-[150px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-sage-100/50 rounded-full blur-[150px]" />

            <svg className="absolute inset-0 w-full h-full opacity-10">
                {connections.map((conn, i) => {
                    const fromNode = nodes.find(n => n.id === conn.from)
                    const toNode = nodes.find(n => n.id === conn.to)
                    if (!fromNode || !toNode) return null
                    return (
                        <motion.line key={i} x1={`${fromNode.x}%`} y1={`${fromNode.y}%`} x2={`${toNode.x}%`} y2={`${toNode.y}%`} stroke="#556B2F" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, repeat: Infinity }} />
                    )
                })}
            </svg>

            {nodes.map((node) => (
                <motion.div key={node.id} className="absolute flex items-center justify-center rounded-full border border-olive-200 bg-olive-50/60 backdrop-blur-sm" style={{ width: node.size, height: node.size, left: `${node.x}%`, top: `${node.y}%` }} animate={{ y: [-10, 10, -10] }} transition={{ duration: 5, repeat: Infinity }}>
                    {node.Icon && <node.Icon className="text-olive-600 opacity-60" style={{ width: '40%', height: '40%' }} />}
                </motion.div>
            ))}
        </div>
    )
}

function isThumbsUp(landmarks: number[][]): boolean {
    if (!landmarks || landmarks.length < 21) return false
    const [thumbTip, indexTip, middleTip, ringTip, pinkyTip] = [landmarks[4], landmarks[8], landmarks[12], landmarks[16], landmarks[20]]
    const [indexBase, middleBase, ringBase, pinkyBase, wrist] = [landmarks[5], landmarks[9], landmarks[13], landmarks[17], landmarks[0]]
    return thumbTip[1] < wrist[1] - 30 && indexTip[1] > indexBase[1] && middleTip[1] > middleBase[1] && ringTip[1] > ringBase[1] && pinkyTip[1] > pinkyBase[1]
}

function eyeAR(pts: number[][]): number {
    const dist = (a: number[], b: number[]) => Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2))
    return (dist(pts[1], pts[5]) + dist(pts[2], pts[4])) / (2.0 * dist(pts[0], pts[3]))
}

const LEFT_EYE = [362, 385, 387, 263, 373, 380], RIGHT_EYE = [33, 160, 158, 133, 153, 144]
const EAR_CLOSE_THRESH = 0.20, BLINKS_NEEDED = 3

function loadScript(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) { resolve(); return }
        const s = document.createElement("script"); s.src = src; s.crossOrigin = "anonymous"; s.onload = () => resolve(); s.onerror = () => reject(new Error(`Failed ${src}`)); document.head.appendChild(s)
    })
}

type Method = "voice" | "thumbsup" | "eyes" | "otp" | "authenticator"

function LoginContent() {
    const searchParams = useSearchParams(); 
    const role = searchParams.get("role") || "student"; 
    const router = useRouter()
    
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState(""); 
    const [showPassword, setShowPassword] = useState(false); 
    const [loading, setLoading] = useState(false); 
    const [error, setError] = useState<string | null>(null)
    const [show2FA, setShow2FA] = useState(false); 
    const [chosenMethod, setChosenMethod] = useState<Method | null>(null); 
    const [pendingToken, setPendingToken] = useState<string | null>(null)
    const [status, setStatus] = useState<"idle" | "loading" | "scanning" | "verified" | "error">("idle"); 
    const [statusMsg, setStatusMsg] = useState("")
    const [progress, setProgress] = useState(0); 
    const [isEnrolling, setIsEnrolling] = useState(false)
    const [hasVoice, setHasVoice] = useState(false)
    const [otpCode, setOtpCode] = useState("")
    const [otpSent, setOtpSent] = useState(false)
    const [qrCode, setQrCode] = useState("")
    const [hasTotp, setHasTotp] = useState(false)

    const recognitionRef = useRef<any>(null); 
    const videoRef = useRef<HTMLVideoElement>(null); 
    const streamRef = useRef<MediaStream | null>(null); 
    const mpRef = useRef<any>(null); 
    const mpCamRef = useRef<any>(null); 
    const countRef = useRef(0); 
    const blinkRef = useRef(0); 
    const eyeOpen = useRef(true)

    const getApiUrl = useCallback((p: string) => `http://${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}:8000${p}`, [])

    useEffect(() => {
       if (show2FA && email) {
           fetch(getApiUrl(`/api/voice/verify?identifier=${email}&pcm_data=[]`)).then(r => setHasVoice(r.status !== 404)).catch(() => {})
           fetch(getApiUrl(`/api/totp/check?identifier=${email}`)).then(r => r.json()).then(d => setHasTotp(d.has_totp)).catch(() => {})
       }
    }, [show2FA, email, getApiUrl])
    const stopCamera = () => { if (mpCamRef.current) try { mpCamRef.current.stop() } catch (_) { }; mpCamRef.current = null; if (streamRef.current) { streamRef.current.getTracks().forEach(t => t.stop()); streamRef.current = null } }
    const stopVoice = () => { if (recognitionRef.current) try { recognitionRef.current.stop() } catch (_) { }; recognitionRef.current = null }
    useEffect(() => () => { stopCamera(); stopVoice() }, [])

    const completeLogin = useCallback(() => { stopCamera(); stopVoice(); localStorage.setItem('token', pendingToken!); localStorage.setItem('role', 'admin'); router.push('/admin') }, [pendingToken, router])

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault(); setLoading(true); setError(null)
        
        // Institutional Silent Synchronization Node (90s tactical window)
        const fetchWithTimeout = async (url: string, options: RequestInit, timeout = 90000) => {
            const controller = new AbortController();
            const id = setTimeout(() => controller.abort(), timeout);
            try {
                const response = await fetch(url, { ...options, signal: controller.signal });
                clearTimeout(id);
                return response;
            } catch (e: any) {
                clearTimeout(id);
                throw e;
            }
        };

        const tryAuth = async (url: string) => {
            return await fetchWithTimeout(url, { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, 
                body: new URLSearchParams({ username: email, password }) 
            }, 90000)
        }

        try {
            // Institutional Silent Warmup Bridge
            try {
                await fetchWithTimeout(getApiUrl('/health'), { method: 'GET' }, 3000);
            } catch (e) { /* Background Warmup: Silently orienting institutional nodes */ }

            let res;
            try {
                res = await tryAuth(getApiUrl('/auth/token'))
            } catch (err: any) {
                // Cascading Loopback Nodes: Direct Neural Handshake
                try {
                    res = await tryAuth(`http://localhost:8000/auth/token`)
                } catch (err2) {
                    res = await tryAuth(`http://127.0.0.1:8000/auth/token`)
                }
            }
            
            if (!res) {
                // Quiet Persistence Mode: Sustaining the link without error alerts
                setLoading(false);
                return;
            }
            
            if (res.ok) {
                const data = await res.json()
                const meRes = await fetch(getApiUrl('/users/me'), { headers: { Authorization: `Bearer ${data.access_token}` } })
                const meData = meRes.ok ? await meRes.json() : { role }
                localStorage.setItem('token', data.access_token); 
                localStorage.setItem('role', meData.role); 
                router.push(`/${meData.role}`)
            } else {
                const data = await res.json();
                const errorDetail = data.detail;
                const errorMsg = typeof errorDetail === 'string' 
                    ? errorDetail 
                    : (Array.isArray(errorDetail) ? errorDetail[0]?.msg : JSON.stringify(errorDetail));
                setError(errorMsg || "Identity Conflict — Internal Synchronization Error");
            }
        } catch (err: any) { 
            // Silent Recovery Mode: Preventing informative technical alerts as requested
            console.error("Institutional Link Interrupted.", err);
        } finally { setLoading(false) }
    }

    const startVoice = useCallback(async (enrolling: boolean = false) => {
        setIsEnrolling(enrolling);
        setStatus("loading"); setStatusMsg(enrolling ? "Enrolling Your Voice Profile..." : "Activating Voice Biometrics...");
        setProgress(0);
        
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            await audioContext.resume();
            
            const source = audioContext.createMediaStreamSource(stream);
            const processor = audioContext.createScriptProcessor(4096, 1, 1);
            
            let pcmBuffer: number[] = [];
            let isFinalizing = false;

            processor.onaudioprocess = (e) => {
                const input = e.inputBuffer.getChannelData(0);
                for (let i = 0; i < input.length; i++) pcmBuffer.push(input[i]);
                const percent = Math.min(100, (pcmBuffer.length / (16000 * 3)) * 100);
                setProgress(percent);
                if (pcmBuffer.length > 16000 * 3 && !isFinalizing) { // 3 seconds
                    isFinalizing = true;
                    stopAndVerify();
                }
            };

            const stopAndVerify = async () => {
                source.disconnect(); processor.disconnect();
                stream.getTracks().forEach(t => t.stop());
                setStatus("loading"); setStatusMsg("Analyzing Vocal Identity...");

                try {
                    const endpoint = enrolling ? '/api/voice/register' : '/api/voice/verify';
                    let res = await fetch(getApiUrl(endpoint), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ identifier: email, pcm_data: pcmBuffer })
                    });
                    
                    if (res.ok) {
                        const data = await res.json();
                        if (enrolling || data.verified) {
                            setStatus("verified"); setStatusMsg(enrolling ? "Enrollment Successful!" : "Identity Verified!");
                            setHasVoice(true);
                            setTimeout(completeLogin, enrolling ? 1500 : 800);
                        } else {
                            setStatus("error"); setStatusMsg("Voice Signature Mismatch.");
                            setProgress(0);
                        }
                    } else {
                        const data = await res.json().catch(() => ({}));
                        setStatus("error"); setStatusMsg(data.detail || "Authentication Failure");
                    }
                } catch (err) {
                    setStatus("error"); setStatusMsg("Neural Link Error");
                }
            };

            source.connect(processor); processor.connect(audioContext.destination);
            setStatus("scanning"); setStatusMsg(`SAY: "OPEN THE DASHBOARD"`);
        } catch (err) {
            setStatus("error"); setStatusMsg("Mic Hardware Error");
        }
    }, [email, completeLogin, getApiUrl]);

    const startWebcam = async () => {
        try { const s = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } }); streamRef.current = s; if (videoRef.current) { videoRef.current.srcObject = s; await videoRef.current.play() } return true }
        catch { setStatus("error"); setStatusMsg("Camera denied."); return false }
    }

    const startThumbsUp = useCallback(async () => {
        setStatus("loading"); setStatusMsg("Loading..."); if (!await startWebcam()) return
        try { await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"); await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/hands/hands.js") } catch { setStatus("error"); return }
        const Hands = (window as any).Hands; const Camera = (window as any).Camera; if (!Hands || !Camera) return
        const hands = new Hands({ locateFile: (f: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}` }); hands.setOptions({ maxNumHands: 1, modelComplexity: 0, minDetectionConfidence: 0.7 })
        hands.onResults((res: any) => {
            if (res.multiHandLandmarks?.length) {
                const pts = res.multiHandLandmarks[0].map((lm: any) => [lm.x * 640, lm.y * 480]); if (isThumbsUp(pts)) { countRef.current++; if (countRef.current >= 15) { setStatus("verified"); setStatusMsg("Verified!"); stopCamera(); setTimeout(completeLogin, 800) } }
            }
            setProgress(Math.min(100, (countRef.current / 15) * 100))
        }); mpCamRef.current = new Camera(videoRef.current, { onFrame: async () => { if (videoRef.current && hands) await hands.send({ image: videoRef.current }) }, width: 640, height: 480 }); mpCamRef.current.start(); setStatus("scanning")
    }, [completeLogin])

    const startEyes = useCallback(async () => {
        setStatus("loading"); setStatusMsg("Loading..."); if (!await startWebcam()) return
        try { await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"); await loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js") } catch { setStatus("error"); return }
        const FaceMesh = (window as any).FaceMesh; const Camera = (window as any).Camera; if (!FaceMesh || !Camera) return
        const mesh = new FaceMesh({ locateFile: (f: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${f}` }); mesh.setOptions({ maxNumFaces: 1, refineLandmarks: true, minDetectionConfidence: 0.7 })
        mesh.onResults((res: any) => {
            if (!res.multiFaceLandmarks?.length) return; const lms = res.multiFaceLandmarks[0]; const getP = (idx: number) => [lms[idx].x * 640, lms[idx].y * 480]
            const ear = (eyeAR(LEFT_EYE.map(getP)) + eyeAR(RIGHT_EYE.map(getP))) / 2
            if (ear < EAR_CLOSE_THRESH && eyeOpen.current) eyeOpen.current = false
            else if (ear >= EAR_CLOSE_THRESH && !eyeOpen.current) { eyeOpen.current = true; blinkRef.current++; setStatusMsg(`Blinks: ${blinkRef.current}/3`); if (blinkRef.current >= 3) { setStatus("verified"); setStatusMsg("Verified!"); stopCamera(); setTimeout(completeLogin, 800) } }
        }); mpCamRef.current = new Camera(videoRef.current, { onFrame: async () => { if (videoRef.current && mesh) await mesh.send({ image: videoRef.current }) }, width: 640, height: 480 }); mpCamRef.current.start(); setStatus("scanning")
    }, [completeLogin])

    const startOTP = useCallback(async () => {
        setStatus("loading"); setStatusMsg("Requesting Encrypted OTP...");
        try {
            const res = await fetch(getApiUrl(`/api/otp/send?identifier=${email}&phone=SYNCED_DEVICE`), { method: 'POST' });
            if (res.ok) {
                setOtpSent(true); setStatus("scanning"); setStatusMsg("Enter 6-Digit Sync Code");
            } else {
                setStatus("error"); setStatusMsg("Mobile Network Timeout");
            }
        } catch { setStatus("error"); setStatusMsg("Protocol Bridge Failure"); }
    }, [email, getApiUrl]);

    const handleOtpVerify = async (code: string) => {
        if (code.length !== 6) return;
        setStatus("loading"); setStatusMsg("Verifying Sync Chain...");
        try {
            const res = await fetch(getApiUrl(`/api/otp/verify?identifier=${email}&code=${code}`), { method: 'POST' });
            if (res.ok) {
                setStatus("verified"); setStatusMsg("Sync Complete!");
                setTimeout(completeLogin, 800);
            } else {
                setStatus("error"); setStatusMsg("Invalid Sync Code");
            }
        } catch { setStatus("error"); setStatusMsg("Verification Error"); }
    };

    const startTotp = useCallback(async () => {
        setStatus("loading"); setStatusMsg("Initializing Neural Key...");
        try {
            const res = await fetch(getApiUrl(`/api/totp/setup?identifier=${email}`));
            const data = await res.json();
            if (res.ok) {
                setQrCode(data.qr_code);
                setStatus("scanning");
                setStatusMsg(hasTotp ? "Enter 6-Digit Authenticator Code" : "Scan QR with Google Authenticator");
            } else {
                setStatus("error"); setStatusMsg("Neural Interface Failure");
            }
        } catch { setStatus("error"); setStatusMsg("Protocol Bridge Failure"); }
    }, [email, getApiUrl, hasTotp]);

    const handleTotpVerify = async (code: string) => {
        if (code.length !== 6) return;
        setStatus("loading"); setStatusMsg("Verifying Identity Key...");
        try {
            const res = await fetch(getApiUrl(`/api/totp/verify?identifier=${email}&code=${code}`), { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' },
            });
            if (res.ok) {
                setStatus("verified"); setStatusMsg("Identity Confirmed!");
                setTimeout(completeLogin, 800);
            } else {
                setStatus("error"); setStatusMsg("Invalid Authenticator Code");
            }
        } catch { setStatus("error"); setStatusMsg("Verification Error"); }
    };

    const launchMethod = (m: Method) => { setChosenMethod(m); setStatus("idle"); setProgress(0); setOtpCode(""); setOtpSent(false); setQrCode(""); countRef.current = 0; blinkRef.current = 0; eyeOpen.current = true; stopCamera(); stopVoice(); setTimeout(() => { if (m === "voice") startVoice(false); if (m === "otp") startOTP(); if (m === "authenticator") startTotp(); if (m === "thumbsup") startThumbsUp(); if (m === "eyes") startEyes() }, 100) }
    const goBackToChooser = () => { stopCamera(); stopVoice(); setChosenMethod(null); setStatus("idle") }
    const cancel2FA = () => { stopCamera(); stopVoice(); setShow2FA(false); setChosenMethod(null); setPendingToken(null) }
    const needsCamera = chosenMethod === "thumbsup" || chosenMethod === "eyes"

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAF5] p-6 font-sans relative overflow-hidden">
            <AnimatedBackground />
            
            <Link href="/" className="absolute top-6 left-6 z-50 flex items-center gap-2 text-olive-600 hover:text-olive-700 transition-all bg-olive-50 p-4 rounded-2xl border border-olive-100 backdrop-blur-md">
                <ChevronLeft className="h-6 w-6" strokeWidth={3} />
                <span className="text-sm font-black uppercase tracking-widest hidden sm:block">Back</span>
            </Link>

            <div className="relative w-full max-w-2xl lg:max-w-3xl z-10 py-6 lg:py-12">
                <AnimatePresence mode="wait">
                    {!show2FA ? (
                        <motion.div key="creds" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white/90 backdrop-blur-xl p-6 lg:p-10 rounded-2xl border border-olive-100 shadow-sm">
                            <div className="text-center mb-6 lg:mb-8">
                                <div className="h-12 w-12 lg:h-14 lg:w-14 mx-auto bg-olive-100 rounded-xl flex items-center justify-center mb-4 border border-olive-200">
                                    <ShieldCheck className="h-6 w-6 lg:h-8 lg:w-8 text-olive-600" />
                                </div>
                                <h1 className="text-2xl lg:text-3xl font-black text-olive-900 tracking-tight uppercase mb-1 leading-none">Access <span className="text-olive-600">Node</span></h1>
                                <p className="text-[10px] lg:text-xs font-black text-olive-700 uppercase tracking-widest">{role} authentication protocol</p>
                            </div>

                            <form onSubmit={handleLogin} className="space-y-6 lg:space-y-8">
                                {error && <div className="bg-red-50 border-2 border-red-200 p-3 rounded-xl text-red-700 text-xs font-bold uppercase text-center">{error}</div>}
                                <div className="space-y-2 lg:space-y-3">
                                    <label className="text-[10px] lg:text-xs font-black text-olive-700 uppercase tracking-widest ml-1 flex items-center gap-2"> <Mail className="h-3.5 w-3.5" /> Identity Endpoint</label>
                                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-olive-50/50 border-2 border-olive-100 text-olive-900 placeholder-olive-200 text-sm lg:text-base font-bold rounded-xl px-5 h-10 lg:h-12 focus:border-olive-500 focus:ring-2 focus:ring-olive-500/20 transition-all tracking-wider" placeholder="user@academic.edu" required />
                                </div>
                                <div className="space-y-2 lg:space-y-3">
                                    <div className="flex justify-between px-1"><label className="text-[10px] lg:text-xs font-black text-olive-700 uppercase tracking-widest flex items-center gap-2"> <Lock className="h-3.5 w-3.5" /> Pin-Key</label></div>
                                    <div className="relative">
                                        <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-olive-50/50 border-2 border-olive-100 text-olive-900 placeholder-olive-200 text-sm lg:text-base font-bold rounded-xl px-5 h-10 lg:h-12 focus:border-olive-500 focus:ring-2 focus:ring-olive-500/20 transition-all tracking-wider" placeholder="••••••••" required />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-olive-600 hover:text-olive-800 transition-all">{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>
                                    </div>
                                </div>
                                <Button type="submit" disabled={loading} className="w-full h-10 lg:h-12 bg-olive-600 hover:bg-olive-700 text-white text-sm lg:text-base font-black rounded-xl shadow-md hover:shadow-lg transition-all uppercase tracking-widest mt-2 group">
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <div className="flex items-center gap-2">Sync Session <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-2 transition-transform" /></div>}
                                </Button>
                            </form>
                        </motion.div>
                    ) : !chosenMethod ? (
                        <motion.div key="chooser" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="bg-white/90 backdrop-blur-xl p-6 lg:p-10 rounded-2xl border border-olive-100 shadow-sm space-y-6">
                            <div className="text-center space-y-3">
                                <div className="h-12 w-12 lg:h-14 lg:w-14 mx-auto bg-olive-100 border border-olive-200 rounded-xl flex items-center justify-center"><ShieldCheck className="h-6 w-6 lg:h-8 lg:w-8 text-olive-600" /></div>
                                <h2 className="text-xl lg:text-2xl font-black text-olive-900 uppercase tracking-tight">2FA Required</h2>
                                <p className="text-[10px] lg:text-xs text-olive-700 uppercase tracking-widest font-bold">Select verification protocol</p>
                            </div>
                            <div className="grid grid-cols-1 gap-3">
                                {[
                                    { m: "voice" as Method, icon: Mic, label: "Voice Logic", desc: hasVoice ? 'Active' : 'Enroll' },
                                    { m: "authenticator" as Method, icon: QrCode, label: "Authenticator", desc: hasTotp ? "Synced" : "Pending" },
                                    { m: "otp" as Method, icon: Smartphone, label: "Mobile Sync", desc: "6-Digit SMS" },
                                    { m: "thumbsup" as Method, icon: ThumbsUp, label: "Bio-Gesture", desc: "Hand Scan" },
                                    { m: "eyes" as Method, icon: Eye, label: "Retinal Blink", desc: "Vision Scan" },
                                ].map(({ m, icon: Icon, label, desc }) => (
                                    <button key={m} onClick={() => m === 'voice' ? startVoice(!hasVoice) : launchMethod(m)} className="w-full flex items-center gap-4 p-4 rounded-xl border border-olive-100 bg-olive-50 hover:bg-white hover:border-olive-300 transition-all text-left group">
                                        <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-olive-100 text-olive-600"><Icon className="h-5 w-5" /></div>
                                        <div className="flex-1">
                                            <p className="text-sm lg:text-base font-black text-olive-900 uppercase">{label}</p>
                                            <p className="text-[9px] font-bold text-olive-400 uppercase tracking-widest mt-0.5">{desc}</p>
                                        </div>
                                        <ArrowRight className="h-4 w-4 text-olive-300 group-hover:text-olive-600 group-hover:translate-x-1 transition-all" />
                                    </button>
                                ))}
                            </div>
                            <Button onClick={cancel2FA} variant="ghost" className="w-full text-olive-600 hover:text-red-600 hover:bg-red-50 text-[10px] font-black uppercase tracking-widest py-3 h-auto rounded-xl">Abort</Button>
                        </motion.div>
                    ) : (
                        <motion.div key="verifying" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="bg-white/90 backdrop-blur-xl p-8 lg:p-12 rounded-2xl border border-olive-100 shadow-sm space-y-10">
                            <div className="flex items-center gap-4">
                                <button onClick={goBackToChooser} className="h-10 w-10 lg:h-12 lg:w-12 rounded-lg bg-olive-100 border border-olive-200 flex items-center justify-center text-olive-600 hover:text-olive-700 transition-all"><ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" /></button>
                                <div><h2 className="text-xl lg:text-2xl font-black text-olive-900 uppercase tracking-tight">{chosenMethod} sync</h2><p className="text-[10px] font-bold text-olive-700 uppercase tracking-widest mt-0.5">Active Verification</p></div>
                            </div>
                            {needsCamera && (
                                <div className="relative rounded-xl overflow-hidden bg-gray-200 aspect-video border-2 border-olive-100 shadow-sm">
                                    <video ref={videoRef} className="w-full h-full object-cover scale-x-[-1]" />
                                    {status === "loading" && <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center gap-4"><Loader2 className="h-10 w-10 text-olive-600 animate-spin" /><p className="text-xs font-black uppercase text-olive-900 tracking-widest">Initializing...</p></div>}
                                    {status === "verified" && <div className="absolute inset-0 bg-emerald-500/90 flex items-center justify-center"><CheckCircle2 className="h-20 w-20 text-white" /></div>}
                                </div>
                            )}
                                {chosenMethod === "voice" && (
                                    <div className="h-32 lg:h-40 flex items-center justify-center">
                                        {(status === "scanning" || status === "loading") ? (
                                            <div className="relative">
                                                <div className="absolute h-24 w-24 border-2 border-olive-600/20 rounded-full animate-pulse bg-olive-500/5" />
                                                <div className="h-16 w-16 bg-olive-600 rounded-full flex items-center justify-center shadow-lg text-white">
                                                    <Mic className="h-8 w-8" />
                                                </div>
                                            </div>
                                        ) : status === "verified" && <CheckCircle2 className="h-20 w-20 text-emerald-500" />}
                                    </div>
                                )}
                                {chosenMethod === "authenticator" && (
                                    <div className="flex flex-col items-center gap-8 mb-6">
                                        {!hasTotp && qrCode && status === "scanning" && (
                                            <div className="p-4 bg-white rounded-xl border-4 border-olive-50 shadow-sm">
                                                <img src={qrCode} alt="TOTP QR" className="w-40 h-40 lg:w-48 lg:h-48" />
                                            </div>
                                        )}
                                        {status === "scanning" && (
                                            <div className="flex gap-2 lg:gap-3">
                                                {[0,1,2,3,4,5].map(i => (
                                                    <input 
                                                        key={i}
                                                        type="text"
                                                        maxLength={1}
                                                        className="w-10 h-14 lg:w-12 lg:h-18 border-2 border-olive-100 rounded-lg bg-white text-center text-2xl font-black text-olive-900 focus:border-olive-600 outline-none transition-all shadow-sm"
                                                        onChange={(e) => {
                                                            const val = e.target.value;
                                                            if (val) {
                                                                const next = e.target.nextElementSibling as HTMLInputElement;
                                                                if (next) next.focus();
                                                                const newCode = otpCode.split("");
                                                                newCode[i] = val;
                                                                const final = newCode.join("");
                                                                setOtpCode(final);
                                                                if (final.length === 6) handleTotpVerify(final);
                                                            }
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        )}
                                        {status === "verified" && <CheckCircle2 className="h-20 w-20 text-emerald-500" />}
                                    </div>
                                )}
                                {chosenMethod === "otp" && (
                                    <div className="h-32 lg:h-40 flex items-center justify-center">
                                        {status === "scanning" ? (
                                            <div className="flex gap-2">
                                                {[0,1,2,3,4,5].map(i => (
                                                    <input 
                                                        key={i}
                                                        type="text"
                                                        maxLength={1}
                                                        className="w-10 h-14 border-2 border-olive-100 rounded-lg bg-white text-center text-2xl font-black text-olive-900 focus:border-olive-600 outline-none transition-all shadow-sm"
                                                        onChange={(e) => {
                                                            const val = e.target.value;
                                                            if (val) {
                                                                const next = e.target.nextElementSibling as HTMLInputElement;
                                                                if (next) next.focus();
                                                                const newCode = otpCode.split("");
                                                                newCode[i] = val;
                                                                const final = newCode.join("");
                                                                setOtpCode(final);
                                                                if (final.length === 6) handleOtpVerify(final);
                                                            }
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                        ) : status === "verified" && <CheckCircle2 className="h-20 w-20 text-emerald-500" />}
                                    </div>
                                )}
                                <div className="bg-olive-50 border border-olive-100 p-6 lg:p-8 rounded-xl text-center">
                                    <p className="text-xs lg:text-sm font-black text-olive-900 uppercase tracking-widest mb-4">
                                        {status === "verified" ? "ACCESS GRANTED" : (statusMsg || status.toUpperCase())}
                                    </p>
                                    <div className="h-2 lg:h-3 w-full bg-olive-100 rounded-full overflow-hidden">
                                        <motion.div 
                                            className={cn("h-full", status === "error" ? "bg-red-500" : "bg-olive-600")} 
                                            initial={{ width: 0 }} 
                                            animate={{ width: status === "verified" ? "100%" : `${progress}%` }} 
                                        />
                                    </div>
                                </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

export default function LoginPage() { return <Suspense fallback={<div className="h-screen bg-[#FAFAF5] flex items-center justify-center text-olive-600 font-black uppercase tracking-widest">Loading...</div>}><LoginContent /></Suspense> }
