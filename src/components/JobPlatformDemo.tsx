import { useCallback, useEffect, useMemo, useState } from 'react'
import { Steps } from 'intro.js-react'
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
} from 'lucide-react'

const TOUR_KEY = 'jobPlatformTourCompleted'
const ONBOARDING_KEY = 'onboardingCompleted'
const TOUR_VERSION_KEY = 'jobPlatformTourVersion'
const TOUR_VERSION = '1'

export default function JobPlatformDemo() {
	const [enabled, setEnabled] = useState(false)
	const [stepIndex, setStepIndex] = useState(0)
	const [completed, setCompleted] = useState(false)
	const [activeSteps, setActiveSteps] = useState<any[]>([])

	const baseSteps = useMemo(
		() => [
			{
				element: '.resume-manager',
				title: 'Resume Manager',
				intro:
					"Create your professional profile. This unlocks Auto Apply and improves match quality.",
				position: 'bottom',
			},
			{
				element: '.auto-apply',
				title: 'Auto Apply',
				intro:
					'Set your job search preferences and let the platform apply to matching roles automatically.',
				position: 'bottom',
			},
			{
				element: '.tailored-apply',
				title: 'Tailored Apply',
				intro:
					'Customize resumes to up to 100 job descriptions for maximum visibility and ATS fit.',
				position: 'bottom',
			},
			{
				element: '.resume-builder',
				title: 'Resume Builder',
				intro:
					'Build polished, ATS-friendly resumes using modern templates and sections.',
				position: 'bottom',
			},
			{
				element: '.cover-letter',
				title: 'Cover Letters',
				intro: 'Generate personalized cover letters that align to each target role.',
				position: 'bottom',
			},
			{
				element: '.resume-score',
				title: 'Resume Score',
				intro:
					'Check ATS compatibility, keyword coverage, and structure; get actionable improvements.',
				position: 'bottom',
			},
			{
				element: '.analytics',
				title: 'Analytics',
				intro: 'Track applied jobs, responses, interviews, and outcomes across platforms.',
				position: 'bottom',
			},
			{
				element: '.settings-link',
				title: 'Settings',
				intro: 'Manage preferences, integrations, and account configuration.',
				position: 'bottom',
			},
			{
				element: '.billing-link',
				title: 'Billing',
				intro: 'Manage plans, payment methods, invoices, and usage.',
				position: 'bottom',
			},
		],
		[],
	)

	// Build final steps list by skipping steps with missing targets
	useEffect(() => {
		const computeSteps = () => {
			return baseSteps.filter((s) => typeof s.element === 'string' ? !!document.querySelector(s.element as string) : true)
		}
		setActiveSteps(computeSteps())
	}, [baseSteps])

	// Auto-start tour logic: after onboarding or via URL param, with versioning and initial step support
	useEffect(() => {
		const params = new URLSearchParams(window.location.search)
		const forceTour = params.get('tour') === '1'
		const onboardedParam = params.get('onboarded') === '1'
		const urlStep = params.get('tourStep')
		if (onboardedParam) localStorage.setItem(ONBOARDING_KEY, 'true')

		const storedVersion = localStorage.getItem(TOUR_VERSION_KEY)
		const seen = localStorage.getItem(TOUR_KEY) === 'true'
		const onboarded = localStorage.getItem(ONBOARDING_KEY) === 'true'

		// Force rerun if version changed
		const needsRerun = storedVersion !== TOUR_VERSION
		if (needsRerun) {
			localStorage.removeItem(TOUR_KEY)
		}

		if (((!seen && onboarded) || forceTour || needsRerun)) {
			if (urlStep && !Number.isNaN(Number(urlStep))) setStepIndex(Math.max(0, Math.min(Number(urlStep), baseSteps.length - 1)))
			const timer = setTimeout(() => setEnabled(true), 400)
			return () => clearTimeout(timer)
		} else if (seen) {
			setCompleted(true)
		}
	}, [baseSteps.length])

	// Lock background scroll while tour runs (better mobile UX)
	useEffect(() => {
		if (enabled) {
			document.body.style.overflow = 'hidden'
			return () => {
				document.body.style.overflow = ''
			}
		}
	}, [enabled])

	// Hotkeys: H to start, R to replay
	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.key.toLowerCase() === 'h') startTour()
			if (e.key.toLowerCase() === 'r') replayTour()
		}
		window.addEventListener('keydown', handler)
		return () => window.removeEventListener('keydown', handler)
	}, [])

	const onExit = useCallback(() => {
		setEnabled(false)
		setStepIndex(0)
		setCompleted(true)
		localStorage.setItem(TOUR_KEY, 'true')
		localStorage.setItem(TOUR_VERSION_KEY, TOUR_VERSION)
	}, [])

	const onComplete = onExit

	const startTour = useCallback(() => {
		setEnabled(true)
		setStepIndex(0)
	}, [])

	const replayTour = useCallback(() => {
		localStorage.removeItem(TOUR_KEY)
		setCompleted(false)
		startTour()
	}, [startTour])

	return (
		<div className="min-h-screen bg-gray-50">
			<header className="bg-white shadow-sm border-b">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						<div className="flex items-center space-x-2">
							<Briefcase className="h-7 w-7 text-blue-600" />
							<span className="text-lg font-bold text-gray-900">Vordx Careers</span>
						</div>
						<div className="flex items-center gap-2">
							<button onClick={startTour} className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-md">
								<HelpCircle className="h-5 w-5" />
								<span className="hidden sm:inline">Help</span>
							</button>
							{completed && (
								<button onClick={replayTour} className="flex items-center gap-2 px-3 py-2 text-green-600 hover:bg-green-50 rounded-md">
									<Play className="h-5 w-5" />
									<span className="hidden sm:inline">Replay</span>
								</button>
							)}
							<div className="flex items-center gap-2">
								<div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
									<User className="h-5 w-5 text-white" />
								</div>
								<span className="hidden sm:inline text-gray-700">John Doe</span>
							</div>
						</div>
					</div>
				</div>
			</header>

			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 mb-8 text-white">
					<h1 className="text-2xl font-bold mb-2">Welcome back, John!</h1>
					<p className="text-blue-100">Ready to accelerate your job search? Let's get you more interviews.</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<div className="bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center">
							<div className="p-2 bg-blue-100 rounded-lg">
								<User className="h-6 w-6 text-blue-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600">Profile Complete</p>
								<p className="text-2xl font-semibold text-gray-900">85%</p>
							</div>
						</div>
					</div>
					<div className="bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center">
							<div className="p-2 bg-green-100 rounded-lg">
								<Search className="h-6 w-6 text-green-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600">Jobs Applied</p>
								<p className="text-2xl font-semibold text-gray-900">47</p>
							</div>
						</div>
					</div>
					<div className="bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center">
							<div className="p-2 bg-yellow-100 rounded-lg">
								<Clock className="h-6 w-6 text-yellow-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600">Interviews</p>
								<p className="text-2xl font-semibold text-gray-900">8</p>
							</div>
						</div>
					</div>
					<div className="bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center">
							<div className="p-2 bg-purple-100 rounded-lg">
								<TrendingUp className="h-6 w-6 text-purple-600" />
							</div>
							<div className="ml-4">
								<p className="text-sm text-gray-600">Responses</p>
								<p className="text-2xl font-semibold text-gray-900">15</p>
							</div>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					<div className="lg:col-span-2 space-y-6">
						<div className="resume-manager bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center justify-between mb-4">
								<div className="flex items-center space-x-3">
									<User className="h-6 w-6 text-blue-600" />
									<h2 className="text-xl font-semibold text-gray-900">Resume Manager</h2>
								</div>
								<span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Required</span>
							</div>
							<p className="text-gray-600 mb-4">Create and manage your professional profile to unlock Auto Apply features.</p>
							<div className="flex items-center space-x-4">
								<button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Complete Profile</button>
								<span className="text-sm text-gray-500">15% remaining</span>
							</div>
						</div>

						<div className="auto-apply bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center space-x-3 mb-4">
								<Search className="h-6 w-6 text-green-600" />
								<h2 className="text-xl font-semibold text-gray-900">Auto Apply</h2>
							</div>
							<p className="text-gray-600 mb-4">Set your preferences and let AI apply to matching jobs automatically.</p>
							<div className="grid grid-cols-2 gap-4 mb-4">
								<div>
									<p className="text-sm text-gray-500">Target Roles</p>
									<p className="font-medium">Frontend Developer</p>
								</div>
								<div>
									<p className="text-sm text-gray-500">Location</p>
									<p className="font-medium">Remote, San Francisco</p>
								</div>
							</div>
							<button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Configure Auto Apply</button>
						</div>

						<div className="tailored-apply bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center space-x-3 mb-4">
								<Target className="h-6 w-6 text-purple-600" />
								<h2 className="text-xl font-semibold text-gray-900">Tailored Apply</h2>
							</div>
							<p className="text-gray-600 mb-4">Customize resumes for specific jobs to maximize your visibility.</p>
							<div className="flex items-center justify-between mb-4">
								<span className="text-sm text-gray-500">Applications used: 23/100</span>
								<div className="w-32 bg-gray-200 rounded-full h-2">
									<div className="bg-purple-600 h-2 rounded-full" style={{ width: '23%' }}></div>
								</div>
							</div>
							<button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">Start Tailoring</button>
						</div>
					</div>

					<div className="space-y-6">
						<div className="resume-builder bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center space-x-3 mb-4">
								<FileText className="h-6 w-6 text-orange-600" />
								<h2 className="text-lg font-semibold text-gray-900">Resume Builder</h2>
							</div>
							<p className="text-gray-600 text-sm mb-4">Create professional resumes with AI assistance.</p>
							<div className="space-y-2 mb-4">
								<button className="w-full text-left px-3 py-2 bg-gray-50 rounded hover:bg-gray-100 flex items-center gap-2">
									<FileText className="h-4 w-4" />
									<span className="text-sm">Software Engineer Resume</span>
								</button>
							</div>
							<button className="w-full px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 text-sm">Create New Resume</button>
						</div>

						<div className="cover-letter bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center space-x-3 mb-4">
								<Mail className="h-6 w-6 text-red-600" />
								<h2 className="text-lg font-semibold text-gray-900">Cover Letters</h2>
							</div>
							<p className="text-gray-600 text-sm mb-4">Generate personalized cover letters instantly.</p>
							<button className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm">Generate Cover Letter</button>
						</div>

						<div className="resume-score bg-white rounded-lg p-6 shadow-sm">
							<div className="flex items-center space-x-3 mb-4">
								<Star className="h-6 w-6 text-yellow-600" />
								<h2 className="text-lg font-semibold text-gray-900">Resume Score</h2>
							</div>
							<div className="text-center mb-4">
								<div className="text-3xl font-bold text-yellow-600 mb-1">8.5/10</div>
								<p className="text-sm text-gray-600">Great score! Room for improvement.</p>
							</div>
							<button className="w-full px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 text-sm">View Detailed Report</button>
						</div>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
					<div className="analytics bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center space-x-3 mb-6">
							<BarChart3 className="h-6 w-6 text-indigo-600" />
							<h2 className="text-xl font-semibold text-gray-900">Analytics</h2>
						</div>
						<div className="space-y-4">
							<h3 className="font-medium text-gray-900">Recent Applications</h3>
							<div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
								<div>
									<p className="font-medium text-gray-900">Frontend Developer</p>
									<p className="text-sm text-gray-600">TechCorp</p>
								</div>
								<div className="text-right">
									<span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">pending</span>
									<p className="text-xs text-gray-500 mt-1">2 days ago</p>
								</div>
							</div>
						</div>
						<button className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">View Full Analytics</button>
					</div>

					<div className="settings-billing bg-white rounded-lg p-6 shadow-sm">
						<div className="flex items-center space-x-3 mb-6">
							<Settings className="h-6 w-6 text-gray-600" />
							<h2 className="text-xl font-semibold text-gray-900">Settings & Billing</h2>
						</div>
						<div className="space-y-4">
							<div className="p-4 bg-green-50 rounded-lg border border-green-200">
								<div className="flex items-center gap-3">
									<CheckCircle className="h-5 w-5 text-green-600" />
									<div>
										<p className="font-medium text-green-900">Pro Plan Active</p>
										<p className="text-sm text-green-700">Next billing: March 15, 2025</p>
									</div>
								</div>
							</div>
							<div className="space-y-3">
								<button className="settings-link w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg"><User className="h-5 w-5 text-gray-400" /> <span>Account Settings</span></button>
								<button className="billing-link w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg"><CreditCard className="h-5 w-5 text-gray-400" /> <span>Billing & Subscription</span></button>
								<button className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 rounded-lg"><Settings className="h-5 w-5 text-gray-400" /> <span>Preferences</span></button>
							</div>
						</div>
					</div>
				</div>
			</main>

			{/* Floating quick controls */}
			<div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
				<button onClick={startTour} className="px-3 py-2 rounded-full shadow bg-blue-600 text-white text-sm">Start Tour</button>
				{completed && (
					<button onClick={replayTour} className="px-3 py-2 rounded-full shadow bg-gray-800 text-white text-sm">Replay</button>
				)}
			</div>

			<Steps
				enabled={enabled}
				steps={activeSteps as any}
				initialStep={stepIndex}
				onExit={onExit}
				onComplete={onComplete}
				options={{
					nextLabel: 'Next',
					prevLabel: 'Back',
					doneLabel: 'Finish',
					showProgress: true,
					showBullets: false,
					exitOnOverlayClick: false,
					disableInteraction: false,
					tooltipClass: 'introjs-vordx',
					highlightClass: 'introjs-vordx-highlight',
					scrollToElement: true,
					keyboardNavigation: true,
					overlayOpacity: 0.5,
					scrollTo: 'element',
					scrollPadding: 80,
				}}
			/>
		</div>
	)
} 