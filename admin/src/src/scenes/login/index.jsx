import React from 'react'

const login = () => {
    return (
        <div className=''>
            <div className=''>
                <h3 className=''>Log In</h3>
                <div className=''>
                    <label className='' >E-mail</label>
                    <input className='' type='email' value={email}/>
                </div>
                <div className=''>
                    <label className=''>Password</label>
                    <input className='' type='password' value={password}/>
                </div>
                <div className=''>
                    <input type='' onChange={(e) => setCheckPassword(e.target.checked)} />
                    <div className=''> {checkPassword && <CheckOutlined className='' /> } </div>
                    <label>show password</label>
                </div>
                <button className='' onClick={handleSubmit}>Log in</button>
                <div className=''>
                    <Link to='/'>forgot password ?</Link>
                </div>
                <div className=''>
                    <div></div>
                    <span>Or</span>
                </div>
                <div className=''>
                    <button className='' onClick={handleSubmit}><Google /> Log in with google</button>
                </div>
                <div className=''>
                    <div>Need an account? </div>
                    <Link to='/signup'> Sign Up</Link>
                </div>
            </div>
        </div>
    )
}

export default login