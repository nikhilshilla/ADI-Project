import Navbar from '../Components/Global components/Navbar'
import Navigation from '../Components/Local components/Navigation'


function Eiacp() {
  return (
    <>
      <Navbar />
      <Navigation />
      <div className="eiacp-container">
        <h1>EIACP Network</h1>

        <section className="genesis-section">
          <h2>Genesis and Growth</h2>
          <p>
            The Environmental Information System (ENVIS) came into existence as a plan programme in 1983.
            ENVIS is a comprehensive network of environmental information centres located, across the country
            for environmental information collection, collation, storage, retrieval and dissemination to
            different users, which includes decision makers, researchers, academicians, policy planners,
            research scientists and general public, etc.
          </p>

          <p>
            The network was expanded gradually with the involvement of thematic subject areas. The Centres
            are located in autonomous bodies under the Ministry and in State Government Departments/
            Organisations; and notable Non-Governmental Organizations (NGOs) and institutions of excellence
            in higher education and research.
          </p>

          <p>
            The ENVIS Scheme which was previously under the umbrella scheme 'Decision Support System for
            Environmental Awareness, Policy, Planning and Outcome Evaluation' has been subsumed within the
            revamped scheme of Environment Education, Awareness, Research and Skill Development which has
            been approved for 2021-22 to 2025-26 in June 2022. The revamped scheme has three components and
            one of the component is Environmental Information, Awareness Capacity Building and Livelihood
            Programme (EIACP).
          </p>
        </section>
      </div>
    </>
  )
}

export default Eiacp