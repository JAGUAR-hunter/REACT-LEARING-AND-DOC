
import Message from '../components/ui/Message'
import CountriesLayou from '../components/layout/CountriesLayou'
const messsage = "Hello michael"

const Home = () => {

  return (
    <>
      <Message message={messsage} />
      <Welcome name="Michael" />
      <CountriesLayou/>
    </>
  )
}

function Welcome(props) {
  return <h1>How are you, {props.name}</h1>
}

export default Home