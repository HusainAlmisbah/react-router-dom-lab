import { Link } from 'react-router'

function Navbar() {

  return (
    <div>
      <Link to="/">Home</Link> <> | </>
      <Link to="/mailboxes/:mailboxId">Mailbox Details</Link><> | </>
      <Link to="/new-mailbox">Mailbox Form</Link><> | </>
      <Link to="/mailboxes">Mailbox List</Link>
    </div>
  )
}

export default Navbar