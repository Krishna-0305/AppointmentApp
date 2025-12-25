import './index.css'

const AppointmentItem = ({appointmentDetails, onClickStar}) => {
  const {title, date, isStarred, id} = appointmentDetails

  const starImg = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const toggleStar = () => {
    onClickStar(id)
  }

  return (
    <li className="appointmentItem-container">
      <div className="appointment-title-star">
        <p className="appointment-title">{title}</p>
        <button
          data-testid="star"
          onClick={toggleStar}
          className="star-btn"
          type="button"
        >
          <img className="star" src={starImg} alt="star" />
        </button>
      </div>
      <p className="date-day">Date: {date}</p>
    </li>
  )
}

export default AppointmentItem
