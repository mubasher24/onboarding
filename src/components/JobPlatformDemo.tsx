import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import introJs from 'intro.js'
import {
	User,
	Search,
	Target,
	FileText,
	Mail,
	Star,
	BarChart3,
	Settings,
	CreditCard,
	HelpCircle,
	Play,
	CheckCircle,
	Briefcase,
	Clock,
	TrendingUp,
	Zap,
	Shield,
	Award,
	ArrowRight,
	RefreshCw,
} from 'lucide-react'

const TOUR_KEY = 'jobPlatformTourCompleted'
const ONBOARDING_KEY = 'onboardingCompleted'
const TOUR_VERSION_KEY = 'jobPlatformTourVersion'
const TOUR_VERSION = '2.0'

interface DashboardStats {
	profileComplete: number
	jobsApplied: number
	interviews: number
	responses: number
	resumeScore: number
}

export default function JobPlatformDemo() {
	const [enabled, setEnabled] = useState(false)
	const [stepIndex, setStepIndex] = useState(0)
	const [completed, setCompleted] = useState(false)
	const [activeSteps, setActiveSteps] = useState<any[]>([])
	const [isLoading, setIsLoading] = useState(false)
	const tourRef = useRef<any>(null)
	const isExitingRef = useRef(false)

	// Enhanced app state for better interactivity
	const [profileCompleted, setProfileCompleted] = useState(false)
	const [preferencesConfigured, setPreferencesConfigured] = useState(false)
	const [tailoredUsed, setTailoredUsed] = useState(23)
	const [stats, setStats] = useState<DashboardStats>({
		profileComplete: 85,
		jobsApplied: 47,
		interviews: 8,
		responses: 15,
		resumeScore: 8.5
	})

	// Enhanced step configuration with better messaging and positioning
	const baseSteps = useMemo(
		() => [
			{
				element: '.resume-manager',
				title: '🎯 Resume Manager',
				intro: profileCompleted
					? '✅ Perfect! Your profile is complete. You can now unlock Auto Apply and start getting interviews faster.'
					: "Start here! Complete your professional profile to unlock Auto Apply. This is your foundation for success.",
				position: 'bottom',
			},
			{
				element: '.auto-apply',
				title: '🚀 Auto Apply',
				intro: preferencesConfigured
					? '✅ Great! Auto Apply is configured and will target your ideal roles and preferred locations automatically.'
					: 'Configure your job preferences here. Set your target roles, salary range, and locations for automated applications.',
				position: 'bottom',
			},
			{
				element: '.tailored-apply',
				title: '🎨 Tailored Apply',
				intro: `Maximize your success rate! Customize resumes for specific jobs. You've used ${Math.min(tailoredUsed, 100)}/100 applications this month.`,
				position: 'bottom',
			},
			{
				element: '.resume-builder',
				title: '📄 Resume Builder',
				intro: 'Create ATS-optimized resumes with our AI-powered builder. Choose from modern templates designed to pass automated screening systems.',
				position: 'top',
			},
			{
				element: '.cover-letter',
				title: '💌 Cover Letters',
				intro: 'Generate compelling, personalized cover letters in seconds. Our AI adapts your message to each specific role and company.',
				position: 'top',
			},
			{
				element: '.resume-score',
				title: '⭐ Resume Score',
				intro: `Your current score is ${stats.resumeScore}/10. Get detailed feedback on ATS compatibility, keyword optimization, and formatting improvements.`,
				position: 'top',
			},
			{
				element: '.analytics',
				title: '📊 Analytics Dashboard',
				intro: 'Track your job search progress. Monitor application rates, response rates, interview conversions, and identify top-performing strategies.',
				position: 'top',
			},
			{
				element: '.settings-link',
				title: '⚙️ Account Settings',
				intro: 'Customize your experience: notification preferences, privacy settings, integrations with job boards, and more.',
				position: 'left',
			},
			{
				element: '.billing-link',
				title: '💳 Billing & Plans',
				intro: 'Manage your subscription, view usage statistics, upgrade your plan, and access premium features for faster results.',
				position: 'left',
			},
		],
		[profileCompleted, preferencesConfigured, tailoredUsed, stats.resumeScore],
	)

	// Filter steps based on DOM availability
	useEffect(() => {
		const computeSteps = () => {
			return baseSteps.filter((s) => {
				if (typeof s.element === 'string') {
					const element = document.querySelector(s.element as string)
					return !!element
				}
				return true
			})
		}
		setActiveSteps(computeSteps())
	}, [baseSteps])

	// Auto-start tour logic with enhanced versioning
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const forceTour = params.get('tour') === '1'
		const onboardedParam = params.get('onboarded') === '1'
		const urlStep = params.get('tourStep')
		
		if (onboardedParam) {
			localStorage.setItem(ONBOARDING_KEY, 'true')
		}

		const storedVersion = localStorage.getItem(TOUR_VERSION_KEY)
		const seen = localStorage.getItem(TOUR_KEY) === 'true'
		const onboarded = localStorage.getItem(ONBOARDING_KEY) === 'true'

		// Force rerun if version changed (for demo updates)
		const needsRerun = storedVersion !== TOUR_VERSION
		if (needsRerun) {
			localStorage.removeItem(TOUR_KEY)
		}

		if (((!seen && onboarded) || forceTour || needsRerun)) {
			if (urlStep && !Number.isNaN(Number(urlStep))) {
				setStepIndex(Math.max(0, Math.min(Number(urlStep), baseSteps.length - 1)))
			}
			// Delayed start for better UX
			const timer = setTimeout(() => setEnabled(true), 600)
			return () => clearTimeout(timer)
		} else if (seen) {
			setCompleted(true)
		}
	}, [baseSteps.length])

	// Enhanced scroll lock for mobile
	useEffect(() => {
		if (enabled) {
			document.body.style.overflow = 'hidden'
			document.body.style.position = 'fixed'
			document.body.style.width = '100%'
			return () => {
				document.body.style.overflow = ''
				document.body.style.position = ''
				document.body.style.width = ''
			}
		}
	}, [enabled])

	// Enhanced keyboard shortcuts
	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.altKey || e.ctrlKey || e.metaKey) return
			if (e.key.toLowerCase() === 'h' && !enabled) startTour()
			if (e.key.toLowerCase() === 'r' && !enabled) replayTour()
			if (e.key === 'Escape' && enabled) handleExit()
		}
		window.addEventListener('keydown', handler)
		return () => window.removeEventListener('keydown', handler)
	}, [enabled])

	const handleExit = useCallback(() => {
		if (isExitingRef.current) return
		isExitingRef.current = true
		setEnabled(false)
		setStepIndex(0)
		setCompleted(true)
		localStorage.setItem(TOUR_KEY, 'true')
		localStorage.setItem(TOUR_VERSION_KEY, TOUR_VERSION)
		try { 
			tourRef.current?.exit() 
		} catch (e) {
			console.log('Tour exit handled gracefully')
		}
		setTimeout(() => { 
			isExitingRef.current = false 
		}, 100)
	}, [])

	const startTour = useCallback(() => {
		if (isLoading) return
		
		setIsLoading(true)
		
		// Ensure tab visibility for better performance
		if (document.visibilityState !== 'visible') {
			const onVis = () => {
				if (document.visibilityState === 'visible') {
					document.removeEventListener('visibilitychange', onVis)
					startTour()
				}
			}
			document.addEventListener('visibilitychange', onVis)
			return
		}

		// Clean up any existing tour
		try { 
			tourRef.current?.exit() 
		} catch (e) {
			console.log('Previous tour cleanup handled')
		}
		
		if (!activeSteps || activeSteps.length === 0) {
			setIsLoading(false)
			return
		}

		// Enhanced tour step configuration
		const tourSteps = activeSteps.map((s: any) => ({
			element: s.element,
			title: s.title,
			intro: s.intro,
			position: s.position || 'bottom',
		}))

		// Create fresh Intro.js instance with enhanced options
		const t = (introJs as any).tour()
		t.setOptions({
			steps: tourSteps,
			nextLabel: 'Next →',
			prevLabel: '← Back',
			doneLabel: '🎉 Finish Tour',
			showProgress: true,
			showBullets: false,
			exitOnOverlayClick: false,
			disableInteraction: false,
			tooltipClass: 'introjs-vordx',
			highlightClass: 'introjs-vordx-highlight',
			scrollToElement: true,
			keyboardNavigation: true,
			overlayOpacity: 0.6,
			scrollPadding: 30,
			helperElementPadding: 10,
		})
		
		t.oncomplete(handleExit)
		t.onexit(handleExit)
		tourRef.current = t

		const boundedIndex = Math.max(0, Math.min(stepIndex, tourSteps.length - 1))
		
		// Enhanced tour start with retry logic
		const attemptStart = () => {
			try {
				t.start()
				if (boundedIndex > 0) {
					setTimeout(() => {
						try {
							if ((t as any).goToStepNumber) {
								(t as any).goToStepNumber(boundedIndex + 1)
							} else if ((t as any).goToStep) {
								(t as any).goToStep(boundedIndex + 1)
							}
						} catch (e) {
							console.log('Step navigation handled gracefully')
						}
					}, 50)
				}
				setIsLoading(false)
			} catch (e) {
				// Retry after brief delay
				setTimeout(() => {
					try {
						t.start()
						if (boundedIndex > 0) {
							setTimeout(() => {
								try {
									if ((t as any).goToStepNumber) {
										(t as any).goToStepNumber(boundedIndex + 1)
									} else if ((t as any).goToStep) {
										(t as any).goToStep(boundedIndex + 1)
									}
								} catch (e) {
									console.log('Retry step navigation handled gracefully')
								}
							}, 50)
						}
						setIsLoading(false)
					} catch (e) {
						console.log('Tour start retry handled gracefully')
						setIsLoading(false)
					}
				}, 100)
			}
		}
		
		// Slight delay for better UX
		setTimeout(attemptStart, 50)
	}, [activeSteps, handleExit, stepIndex, isLoading])

	const replayTour = useCallback(() => {
		localStorage.removeItem(TOUR_KEY)
		setCompleted(false)
		setStepIndex(0)
		startTour()
	}, [startTour])

	// Auto-start when enabled changes
	useEffect(() => {
		if (enabled && !isLoading) {
			startTour()
		}
	}, [enabled, startTour, isLoading])

	// Enhanced action handlers with better UX feedback
	const handleCompleteProfile = () => {
		setProfileCompleted(true)
		setStats(prev => ({ ...prev, profileComplete: 100 }))
		// Show success notification (in real app)
	}

	const handleConfigureAutoApply = () => {
		setPreferencesConfigured(true)
		// Show configuration modal (in real app)
	}

	const handleStartTailoring = () => {
		setTailoredUsed(prev => Math.min(100, prev + 5))
		// Navigate to tailoring interface (in real app)
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
			{/* Enhanced Header */}
			<header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50 sticky top-0 z-50">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						<div className="flex items-center space-x-3">
							<div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
								<Briefcase className="h-6 w-6 text-white" />
							</div>
							<div>
								<span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
									Vordx Careers
								</span>
								<div className="text-xs text-gray-500 font-medium">AI-Powered Job Search</div>
							</div>
						</div>
						<div className="flex items-center gap-3">
							<button 
								onClick={startTour} 
								disabled={isLoading}
								className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-50"
							>
								<HelpCircle className="h-5 w-5" />
								<span className="hidden sm:inline font-medium">Help</span>
							</button>
							{completed && (
								<button 
									onClick={replayTour} 
									disabled={isLoading}
									className="flex items-center gap-2 px-4 py-2 text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 hover:scale-105 disabled:opacity-50"
								>
									<RefreshCw className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
									<span className="hidden sm:inline font-medium">Replay</span>
								</button>
							)}
							<div className="flex items-center gap-3 pl-3 border-l border-gray-200">
								<div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
									<User className="h-5 w-5 text-white" />
								</div>
								<div className="hidden sm:block">
									<div className="font-semibold text-gray-900">John Doe</div>
									<div className="text-xs text-gray-500">Premium Member</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</header>

			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* Enhanced Hero Section */}
				<div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-8 mb-8 text-white shadow-2xl relative overflow-hidden">
					<div className="absolute inset-0 bg-black/10"></div>
					<div className="relative z-10">
						<div className="flex items-center gap-3 mb-4">
							<div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
								<Zap className="h-6 w-6" />
							</div>
							<h1 className="text-3xl font-bold">Welcome back, John!</h1>
						</div>
						<p className="text-blue-100 text-lg mb-6 max-w-2xl">
							Ready to accelerate your job search? Your AI-powered career assistant is here to help you land more interviews.
						</p>
						<div className="flex flex-wrap gap-3">
							<button 
								onClick={startTour}
								className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 hover:scale-105 shadow-lg"
							>
								<Play className="h-5 w-5" />
								Start Interactive Tour
							</button>
							<button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all duration-200">
								<Shield className="h-5 w-5" />
								View Progress
							</button>
						</div>
					</div>
				</div>

				{/* Enhanced Stats Grid */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
						<div className="flex items-center justify-between">
							<div className="flex items-center">
								<div className="p-3 bg-blue-100 rounded-xl">
									<User className="h-6 w-6 text-blue-600" />
								</div>
								<div className="ml-4">
									<p className="text-sm text-gray-600 font-medium">Profile Complete</p>
									<p className="text-2xl font-bold text-gray-900">{stats.profileComplete}%</p>
								</div>
							</div>
							{profileCompleted && <CheckCircle className="h-5 w-5 text-green-500" />}
						</div>
					</div>
					
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
						<div className="flex items-center">
							<div className="p-3 bg-green-100 rounded-xl">
								<Search className="h-6 w-6 text-green-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600 font-medium">Jobs Applied</p>
								<p className="text-2xl font-bold text-gray-900">{stats.jobsApplied}</p>
							</div>
						</div>
					</div>
					
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
						<div className="flex items-center">
							<div className="p-3 bg-yellow-100 rounded-xl">
								<Clock className="h-6 w-6 text-yellow-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600 font-medium">Interviews</p>
								<p className="text-2xl font-bold text-gray-900">{stats.interviews}</p>
							</div>
						</div>
					</div>
					
					<div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
						<div className="flex items-center">
							<div className="p-3 bg-purple-100 rounded-xl">
								<TrendingUp className="h-6 w-6 text-purple-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600 font-medium">Response Rate</p>
								<p className="text-2xl font-bold text-gray-900">{Math.round((stats.responses / stats.jobsApplied) * 100)}%</p>
							</div>
						</div>
					</div>
				</div>

				{/* Main Content Grid */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Left Column - Main Features */}
					<div className="lg:col-span-2 space-y-6">
						{/* Resume Manager */}
						<div className="resume-manager bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center justify-between mb-4">
								<div className="flex items-center space-x-3">
									<div className="p-2 bg-blue-100 rounded-lg">
										<User className="h-6 w-6 text-blue-600" />
									</div>
									<h2 className="text-xl font-semibold text-gray-900">Resume Manager</h2>
								</div>
								<span className={`px-3 py-1 text-sm rounded-full font-medium ${
									profileCompleted 
										? 'bg-green-100 text-green-800' 
										: 'bg-yellow-100 text-yellow-800'
								}`}>
									{profileCompleted ? 'Completed' : 'Required'}
								</span>
							</div>
							<p className="text-gray-600 mb-4">
								Create and manage your professional profile to unlock Auto Apply features and AI-powered job matching.
							</p>
							<div className="flex items-center justify-between">
								<button 
									onClick={handleCompleteProfile}
									className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
								>
									{profileCompleted ? <CheckCircle className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
									{profileCompleted ? 'Profile Complete' : 'Complete Profile'}
								</button>
								<span className="text-sm text-gray-500">
									{profileCompleted ? '🎉 Ready for Auto Apply!' : `${100 - stats.profileComplete}% remaining`}
								</span>
							</div>
						</div>

						{/* Auto Apply */}
						<div className="auto-apply bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center justify-between mb-4">
								<div className="flex items-center space-x-3">
									<div className="p-2 bg-green-100 rounded-lg">
										<Search className="h-6 w-6 text-green-600" />
									</div>
									<h2 className="text-xl font-semibold text-gray-900">Auto Apply</h2>
								</div>
								{preferencesConfigured && (
									<div className="flex items-center gap-2 text-green-600">
										<CheckCircle className="h-4 w-4" />
										<span className="text-sm font-medium">Active</span>
									</div>
								)}
							</div>
							<p className="text-gray-600 mb-4">
								Set your preferences and let our AI apply to matching jobs automatically. Save hours every day.
							</p>
							<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
								<div className="p-3 bg-gray-50 rounded-lg">
									<p className="text-sm text-gray-500 font-medium">Target Roles</p>
									<p className="font-semibold text-gray-900">Frontend Developer, React Developer</p>
								</div>
								<div className="p-3 bg-gray-50 rounded-lg">
									<p className="text-sm text-gray-500 font-medium">Locations</p>
									<p className="font-semibold text-gray-900">Remote, San Francisco, NYC</p>
								</div>
							</div>
							<button 
								onClick={handleConfigureAutoApply}
								className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
									preferencesConfigured
										? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
										: 'bg-green-600 text-white hover:bg-green-700'
								}`}
							>
								{preferencesConfigured ? 'Update Preferences' : 'Configure Auto Apply'}
							</button>
						</div>

						{/* Tailored Apply */}
						<div className="tailored-apply bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center space-x-3 mb-4">
								<div className="p-2 bg-purple-100 rounded-lg">
									<Target className="h-6 w-6 text-purple-600" />
								</div>
								<h2 className="text-xl font-semibold text-gray-900">Tailored Apply</h2>
								<div className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-medium">
									Premium
								</div>
							</div>
							<p className="text-gray-600 mb-4">
								Customize resumes for specific jobs to maximize your visibility and interview rate by up to 40%.
							</p>
							<div className="flex items-center justify-between mb-4">
								<span className="text-sm text-gray-600 font-medium">
									Applications used: {Math.min(tailoredUsed, 100)}/100 this month
								</span>
								<div className="w-32 bg-gray-200 rounded-full h-2">
									<div 
										className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-300" 
										style={{ width: `${Math.min(tailoredUsed, 100)}%` }}
									></div>
								</div>
							</div>
							<div className="flex gap-3">
								<button 
									onClick={handleStartTailoring}
									disabled={tailoredUsed >= 100}
									className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
								>
									<Target className="h-4 w-4" />
									{tailoredUsed >= 100 ? 'Limit Reached' : 'Start Tailoring'}
								</button>
								<button 
									onClick={() => setTailoredUsed(0)}
									className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
								>
									Reset Month
								</button>
							</div>
						</div>
					</div>

					{/* Right Column - Tools & Analytics */}
					<div className="space-y-6">
						{/* Resume Builder */}
						<div className="resume-builder bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center space-x-3 mb-4">
								<div className="p-2 bg-orange-100 rounded-lg">
									<FileText className="h-6 w-6 text-orange-600" />
								</div>
								<h2 className="text-lg font-semibold text-gray-900">Resume Builder</h2>
							</div>
							<p className="text-gray-600 text-sm mb-4">
								Create professional, ATS-optimized resumes with AI assistance and modern templates.
							</p>
							<div className="space-y-2 mb-4">
								<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
									<div className="flex items-center gap-2">
										<FileText className="h-4 w-4 text-gray-400" />
										<span className="text-sm font-medium">Software Engineer Resume</span>
									</div>
									<Award className="h-4 w-4 text-green-500" />
								</div>
							</div>
							<button className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-200 text-sm font-medium">
								Create New Resume
							</button>
						</div>

						{/* Cover Letters */}
						<div className="cover-letter bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center space-x-3 mb-4">
								<div className="p-2 bg-red-100 rounded-lg">
									<Mail className="h-6 w-6 text-red-600" />
								</div>
								<h2 className="text-lg font-semibold text-gray-900">Cover Letters</h2>
							</div>
							<p className="text-gray-600 text-sm mb-4">
								Generate compelling, personalized cover letters in seconds with our AI writer.
							</p>
							<button className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 text-sm font-medium">
								Generate Cover Letter
							</button>
						</div>

						{/* Resume Score */}
						<div className="resume-score bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
							<div className="flex items-center space-x-3 mb-4">
								<div className="p-2 bg-yellow-100 rounded-lg">
									<Star className="h-6 w-6 text-yellow-600" />
								</div>
								<h2 className="text-lg font-semibold text-gray-900">Resume Score</h2>
							</div>
							<div className="text-center mb-4">
								<div className="text-4xl font-bold text-yellow-600 mb-2">{stats.resumeScore}/10</div>
								<p className="text-sm text-gray-600">
									{stats.resumeScore >= 8.5 ? 'Excellent score!' : 'Good score, room for improvement.'}
								</p>
								<div className="mt-3 bg-gray-200 rounded-full h-2">
									<div 
										className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-2 rounded-full transition-all duration-300"
										style={{ width: `${(stats.resumeScore / 10) * 100}%` }}
									></div>
								</div>
							</div>
							<button className="w-full px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors duration-200 text-sm font-medium">
								View Detailed Report
							</button>
						</div>
					</div>
				</div>

				{/* Bottom Section - Analytics & Settings */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
					{/* Analytics */}
					<div className="analytics bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
						<div className="flex items-center space-x-3 mb-6">
							<div className="p-2 bg-indigo-100 rounded-lg">
								<BarChart3 className="h-6 w-6 text-indigo-600" />
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Analytics Dashboard</h2>
						</div>
						<div className="space-y-4">
							<h3 className="font-semibold text-gray-900">Recent Applications</h3>
							<div className="space-y-3">
								<div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
									<div className="flex items-center gap-3">
										<div className="p-2 bg-blue-100 rounded-lg">
											<Briefcase className="h-4 w-4 text-blue-600" />
										</div>
										<div>
											<p className="font-medium text-gray-900">Senior Frontend Developer</p>
											<p className="text-sm text-gray-600">TechCorp Inc.</p>
										</div>
									</div>
									<div className="text-right">
										<span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800 font-medium">
											Interview Scheduled
										</span>
										<p className="text-xs text-gray-500 mt-1">2 days ago</p>
									</div>
								</div>
								<div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
									<div className="flex items-center gap-3">
										<div className="p-2 bg-gray-100 rounded-lg">
											<Briefcase className="h-4 w-4 text-gray-600" />
										</div>
										<div>
											<p className="font-medium text-gray-900">React Developer</p>
											<p className="text-sm text-gray-600">StartupXYZ</p>
										</div>
									</div>
									<div className="text-right">
										<span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 font-medium">
											Applied
										</span>
										<p className="text-xs text-gray-500 mt-1">5 days ago</p>
									</div>
								</div>
							</div>
						</div>
						<button className="w-full mt-6 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium">
							View Full Analytics
						</button>
					</div>

					{/* Settings & Billing */}
					<div className="settings-billing bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
						<div className="flex items-center space-x-3 mb-6">
							<div className="p-2 bg-gray-100 rounded-lg">
								<Settings className="h-6 w-6 text-gray-600" />
							</div>
							<h2 className="text-xl font-semibold text-gray-900">Settings & Account</h2>
						</div>
						<div className="space-y-3">
							<button className="settings-link w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200 border border-gray-100">
								<div className="p-2 bg-blue-100 rounded-lg">
									<User className="h-4 w-4 text-blue-600" />
								</div>
								<div>
									<span className="font-medium text-gray-900">Account Settings</span>
									<p className="text-sm text-gray-500">Profile, preferences, notifications</p>
								</div>
								<ArrowRight className="h-4 w-4 text-gray-400 ml-auto" />
							</button>
							
							<button className="billing-link w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200 border border-gray-100">
								<div className="p-2 bg-green-100 rounded-lg">
									<CreditCard className="h-4 w-4 text-green-600" />
								</div>
								<div>
									<span className="font-medium text-gray-900">Billing & Subscription</span>
									<p className="text-sm text-gray-500">Premium Plan - $29/month</p>
								</div>
								<ArrowRight className="h-4 w-4 text-gray-400 ml-auto" />
							</button>
							
							<button className="w-full flex items-center gap-3 p-4 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200 border border-gray-100">
								<div className="p-2 bg-purple-100 rounded-lg">
									<Shield className="h-4 w-4 text-purple-600" />
								</div>
								<div>
									<span className="font-medium text-gray-900">Privacy & Security</span>
									<p className="text-sm text-gray-500">Data protection, integrations</p>
								</div>
								<ArrowRight className="h-4 w-4 text-gray-400 ml-auto" />
							</button>
						</div>
					</div>
				</div>
			</main>

			{/* Enhanced Floating Controls */}
			<div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3 items-end">
				<div className="flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl shadow-lg border border-gray-200">
					<label htmlFor="startFrom" className="text-sm text-gray-600 font-medium">Start from step:</label>
					<select 
						id="startFrom" 
						className="text-sm border border-gray-300 rounded-lg px-3 py-1 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
						value={stepIndex} 
						onChange={(e) => setStepIndex(Math.max(0, Math.min(Number(e.target.value) || 0, Math.max(0, activeSteps.length - 1))))}
					>
						{activeSteps.map((s, idx) => (
							<option key={idx} value={idx}>
								{idx + 1}. {(s as any).title?.replace(/[🎯🚀🎨📄💌⭐📊⚙️💳]/g, '').trim() || 'Step'}
							</option>
						))}
					</select>
				</div>
				
				<div className="flex gap-2">
					<button 
						onClick={startTour} 
						disabled={isLoading}
						className="flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 hover:scale-105 disabled:opacity-50"
					>
						{isLoading ? (
							<RefreshCw className="h-4 w-4 animate-spin" />
						) : (
							<Play className="h-4 w-4" />
						)}
						Start Tour
					</button>
					
					{completed && (
						<button 
							onClick={replayTour} 
							disabled={isLoading}
							className="flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg bg-gray-800 text-white font-medium hover:bg-gray-900 transition-all duration-200 hover:scale-105 disabled:opacity-50"
						>
							<RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
							Replay
						</button>
					)}
				</div>
			</div>

			{/* Loading Overlay */}
			{isLoading && (
				<div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[70] flex items-center justify-center">
					<div className="bg-white rounded-xl p-6 shadow-2xl flex items-center gap-3">
						<RefreshCw className="h-5 w-5 animate-spin text-blue-600" />
						<span className="font-medium text-gray-900">Starting guided tour...</span>
					</div>
				</div>
			)}
		</div>
	)
} 