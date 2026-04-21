/* eslint-disable react/prop-types */
import React from 'react'
import { Link } from 'react-router-dom'

const PageHeaderCustom = ({title, curPage}) => {
  return (
    <div className="container">
        <div className="row">
                <div className="pageheader-content text-center">
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb justify-content-center">
                            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">{curPage}</li>
                        </ol>
                    </nav>
                </div>
        </div>
    </div>
  )
}

export default PageHeaderCustom