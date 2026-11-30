
import { africanCountries } from "../../data/Coutries"


const Countries = () => {
  console.log(africanCountries.length)
  return (
    <>

      <h1>African Counties</h1>
      <div className="table-wrapper">
        <table className="country-table">
          <thead>
            <tr>

              <th>Country</th>
              <th>Capital city</th>
              <th>Currency</th>
            </tr>

          </thead>
          <tbody>
            {africanCountries.map((country) => {
              return <tr key={country.country}>
                <td>{country.country}</td>
                <td>{country.capital}</td>
                <td>{country.currency}</td>
              </tr>
            })}
          </tbody>
        </table>



      </div>


    </>
  )
}

export default Countries