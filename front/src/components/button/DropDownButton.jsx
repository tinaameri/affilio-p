import { Menu } from '@mantine/core'
import ButtonComponent from '@/components/button/Button'

export default function DropDownButton({ button }) {
    return (
        <Menu shadow="md" width={150} position="bottom">
            <Menu.Target>
                    <ButtonComponent
                        type={button?.login_button?.type}
                        title={button?.login_button?.title}
                    />
            </Menu.Target>
            {button?.dropDownItem?.length > 0 && (
                <Menu.Dropdown>
                    {button?.dropDownItem?.map((item, index) => (
                        <Menu.Item
                            key={index}
                            component="a"
                            href={item?.link}
                            target={item?.newPage}
                        >
                            {item?.title}
                        </Menu.Item>
                    ))}
                </Menu.Dropdown>
            )}
        </Menu>
    )
}
