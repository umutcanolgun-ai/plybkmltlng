import dynamic from 'next/dynamic'

const PlaybookApp = dynamic(() => import('../components/PlaybookApp'), {
  ssr: false
})

export default function Home() {
  return <PlaybookApp />
}
