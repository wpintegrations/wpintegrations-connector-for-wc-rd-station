import { useState } from 'react'
import { Alert, Button, Space } from 'antd'
import { api, bootData } from '../api'

const FORUM = 'https://wordpress.org/support/plugin/wpintegrations-connector-for-wc-rd-station/'

// Asked once, on the plugin's own screen, after several deliveries in a row
// have worked. Any answer closes it for good.
export default function ReviewRequest() {
  const [open, setOpen] = useState(Boolean(bootData.askReview))
  if (!open) {
    return null
  }

  const close = () => {
    setOpen(false)
    api.post('/review/dismiss').catch(() => {})
  }

  return (
    <Alert
      type="info"
      style={{ marginBottom: 16 }}
      message="How is this plugin working for you?"
      description={
        <>
          <p style={{ margin: '0 0 12px' }}>
            An honest review on WordPress.org helps other site owners decide whether to try it. If
            something isn’t right, the support forum is the quickest way to get it fixed.
          </p>
          <Space wrap>
            <Button
              type="primary"
              href={`${FORUM}reviews/#new-post`}
              target="_blank"
              rel="noreferrer"
              onClick={close}
            >
              Write a review
            </Button>
            <Button href={FORUM} target="_blank" rel="noreferrer">
              Get support
            </Button>
            <Button type="text" onClick={close}>
              Don’t ask again
            </Button>
          </Space>
        </>
      }
    />
  )
}
