export type FaviconColor = 'primary' | 'success' | 'warning' | 'info' | 'black'

export type FaviconProps = {
  color: FaviconColor
}

export const Favicon: React.FC<FaviconProps> = ({color = 'warning'}) => {
  const wrapperStyles = getColor(color)


  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignContent: 'center',
      width: '100%',
      height: '100%',
      margin: 0,
      borderRadius: '100%',
      ...wrapperStyles
    }}>
      <h1 style={{
        fontSize: '18px',
        lineHeight: '32px',
        margin: 0,
        fontWeight: 900,
      }}
      >
        C
      </h1>
    </div>
  )
}

function getColor(color: FaviconColor) {
  switch (color) {
    case 'primary':
      return {
        color: 'white',
        backgroundImage: 'linear-gradient(to right, rgb(34, 197, 94), rgb(22, 101, 52))',
      }
    case 'success':
      return {
        color: 'white',
        backgroundImage: 'linear-gradient(to right, rgb(74, 222, 128), rgb(21, 128, 61))',
      }
    case 'warning':
      return {
        color: 'white',
        backgroundImage: 'linear-gradient(to right, rgb(34, 197, 94), rgb(21, 128, 61))',
      }
    case 'info':
      return {
        color: 'white',
        backgroundImage: 'linear-gradient(to right, rgb(22, 163, 74), rgb(20, 83, 45))',
      }
    default:
      return {
        color: 'white',
        backgroundImage: 'linear-gradient(to right, rgb(34, 197, 94), rgb(21, 128, 61))',
      }
  }
}