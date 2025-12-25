import {Component} from 'react'
import {format} from 'date-fns'
import {v4 as uuidv4} from 'uuid'
import AppointmentItem from '../AppointmentItem'
import './index.css'

class Appointments extends Component {
  state = {
    title: '',
    date: '',
    appointmentItemsList: [],
    showAll: true,
  }

  onChangeTitle = e => {
    this.setState({title: e.target.value})
  }

  onChangeDate = e => {
    this.setState({date: e.target.value})
  }

  onSubmitAppointment = e => {
    e.preventDefault()
    const {title, date} = this.state
    const newAppointment = {
      id: uuidv4(),
      title,
      date: format(new Date(date), 'dd MMMM yyyy, EEEE'),
      isStarred: false,
    }
    this.setState(prev => ({
      appointmentItemsList: [...prev.appointmentItemsList, newAppointment],
      title: '',
      date: '',
    }))
  }

  onClickStar = id => {
    this.setState(prev => ({
      appointmentItemsList: prev.appointmentItemsList.map(eachAppointment => {
        if (eachAppointment.id === id) {
          return {...eachAppointment, isStarred: !eachAppointment.isStarred}
        }
        return eachAppointment
      }),
    }))
  }

  toggleShowAll = () => {
    this.setState(prev => ({showAll: !prev.showAll}))
  }

  render() {
    const {title, date, appointmentItemsList, showAll} = this.state
    const visibleAppointments = showAll
      ? appointmentItemsList
      : appointmentItemsList.filter(each => each.isStarred)

    return (
      <div className="app-container">
        <div className="container">
          <div className="upper-section">
            <form onSubmit={this.onSubmitAppointment} className="input-fields">
              <h1>Add Appointment</h1>
              <label htmlFor="title">TITLE</label>
              <input
                onChange={this.onChangeTitle}
                type="text"
                placeholder="Title"
                id="title"
                value={title}
              />
              <label htmlFor="date">DATE</label>
              <input
                value={date}
                onChange={this.onChangeDate}
                type="date"
                id="date"
              />
              <button className="add-button" type="submit">
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
            />
          </div>
          <div className="appointments-section">
            <div className="appointments-header">
              <h1>Appointments</h1>
              <button
                onClick={this.toggleShowAll}
                className={!showAll ? 'showall' : 'starred'}
                type="button"
              >
                Starred
              </button>
            </div>
            <ul>
              {visibleAppointments.map(each => (
                <AppointmentItem
                  key={each.id}
                  appointmentDetails={each}
                  onClickStar={this.onClickStar}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default Appointments
