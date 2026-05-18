import { useCallback, useState } from 'react'
import { LoadingScreen } from '../components/LoadingScreen'
import { Hero } from '../components/Hero'
import { ReviewsSection } from '../components/ReviewsSection'
import { SelectedWorks } from '../components/SelectedWorks'
import { ScheduleSection } from '../components/ScheduleSection'
import { Journal } from '../components/Journal'
import { Explorations } from '../components/Explorations'
import { Stats } from '../components/Stats'
import { ContactFooter } from '../components/ContactFooter'

export default function Index() {
  const [isLoading, setIsLoading] = useState(true)
  const onLoadComplete = useCallback(() => setIsLoading(false), [])

  return (
    <>
      {isLoading && <LoadingScreen onComplete={onLoadComplete} />}
      <Hero ready={!isLoading} />
      <ReviewsSection />
      <SelectedWorks />
      <ScheduleSection />
      <Journal />
      <Explorations />
      <Stats />
      <ContactFooter />
    </>
  )
}
