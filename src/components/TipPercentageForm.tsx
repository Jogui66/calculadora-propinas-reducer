import type { Dispatch } from "react"
import type { OrderActions } from "../reducers/order-reducer"

const tipOptions = [
  {
    id: 'tip-10',
    value: .10,
    label: '10%'
  },
  {
    id: 'tip-20',
    value: .20,
    label: '20%'
  },
  {
    id: 'tip-50',
    value: .50,
    label: '50%'
  },
]

type TipPercentageFormProps = {
    dispatch: Dispatch<OrderActions>,
    tip: number
}

const TipPercentageForm = ({dispatch, tip} : TipPercentageFormProps) => {
  return (
    <div className="space-y-3">
        <h2 className="font-black text-2xl">Propina:</h2>

        <form>
            {tipOptions.map(tipOption => (
                <div 
                    key={tipOption.id}
                    className="flex gap-2"
                    >
                    <input 
                        id={tipOption.id}
                        type="radio"
                        name="tipOption"
                        value={tipOption.value}
                        onChange={ e => dispatch({ type: 'add-tip', payload: {value: +e.target.value}})}
                        checked={tipOption.value === tip}
                    />
                    <label htmlFor={tipOption.id}>{tipOption.label}</label>
                </div>
            ))}
            
            
        </form>
    </div>
  )
}

export default TipPercentageForm