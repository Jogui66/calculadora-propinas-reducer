import type { Dispatch } from "react"
import type { MenuItemType } from "../types"
import type { OrderActions } from "../reducers/order-reducer"

type MenuItemProps = {
    item: MenuItemType,
    dispatch: Dispatch<OrderActions>
}

const MenuItem = ({item, dispatch} : MenuItemProps) => {
  return (
    <button
        className="border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between cursor-pointer"
        onClick={() => dispatch({ type: 'add-item', payload: {item}})}
    >
        <p>{item.name}</p>
        <p className="font-black">${item.price}</p>
    </button>
  )
}

export default MenuItem
