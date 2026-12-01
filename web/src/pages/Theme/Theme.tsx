import CheckboxField from "@components/composites/CheckboxField"
import Fieldset from "@components/composites/Fieldset"
import RadioField from "@components/composites/RadioField"
import SelectField from "@components/composites/SelectField"
import TextAreaField from "@components/composites/TextAreaField"
import TextInputField from "@components/composites/TextInputField"
import Blockquote from "@components/elements/Blockquote"
import Button from "@components/elements/Button"
import Checkbox from "@components/elements/Checkbox"
import CodeBlock from "@components/elements/CodeBlock"
import Icon from "@components/elements/Icon"
import List from "@components/elements/List"
import Radio from "@components/elements/Radio"
import Select from "@components/elements/Select"
import Table from "@components/elements/Table"
import TextArea from "@components/elements/TextArea"
import TextInput from "@components/elements/TextInput"
import fullName from "@lib/Name/fullName"

import s from "./Theme.module.css"

// Showcase of the theme and components
export default function Theme() {
  return (
    <>
      <title>{`Theme | ${fullName}`}</title>
      <div id="theme" className={s.page}>
        <section className={s.section}>
          <h2 className={s.title}>Typography</h2>

          <h1>Heading 1</h1>
          <h2>Heading 2</h2>
          <h3>Heading 3</h3>
          <h4>Heading 4</h4>
          <h5>Heading 5</h5>
          <h6>Heading 6</h6>

          <p>
            Paragraph with <a href="#theme">a link</a>, <strong>strong</strong>, <em>emphasis</em>,{" "}
            <small>small</small>, <mark>mark</mark>, <del>deleted</del>, <ins>inserted</ins>,{" "}
            <abbr title="Abbreviation">abbr</abbr>, H<sub>2</sub>O, x<sup>2</sup>, <code>inline code</code> and{" "}
            <kbd>Ctrl</kbd>.
          </p>

          <hr />
        </section>

        <section className={s.section}>
          <h2 className={s.title}>Content</h2>

          <Blockquote source="Citation">
            <p>Blockquote text.</p>
          </Blockquote>

          <CodeBlock>{"const preformatted = true"}</CodeBlock>

          <List>
            <li>Unordered item</li>
            <li>Another item</li>
          </List>

          <List ordered>
            <li>Ordered item</li>
            <li>Another item</li>
          </List>

          <Table caption="Table caption">
            <thead>
              <tr>
                <th scope="col">Column A</th>
                <th scope="col">Column B</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Cell 1</td>
                <td>Cell 2</td>
              </tr>
            </tbody>
          </Table>
        </section>

        <section className={s.section}>
          <h2 className={s.title}>Buttons</h2>

          <div className={s.row}>
            <Button>Primary</Button>
            <Button disabled>Disabled</Button>
            <Button variant="primary-outline">
              Primary outline
              <Icon name="code" />
            </Button>
            <Button variant="primary-outline" disabled>
              Disabled
            </Button>
            <Button className={s.pill}>Class override</Button>
            <Button>
              <Icon name="download" />
              With icon
            </Button>
          </div>
        </section>

        <section className={s.section}>
          <h2 className={s.title}>Text fields</h2>

          <TextInputField label="Text input" placeholder="Placeholder" description="A short description" maxLength={50} />
          <TextInputField label="Text input with error" type="email" error="Something needs fixing" />
          <TextInput aria-label="Disabled text input" defaultValue="Disabled" disabled />

          <TextAreaField
            label="Text area"
            placeholder="Type to watch it grow"
            description="A short description"
            maxLength={500}
          />
          <TextAreaField label="Text area with error" error="Something needs fixing" />
          <TextArea aria-label="Disabled text area" defaultValue="Disabled" disabled />
        </section>

        <section className={s.section}>
          <h2 className={s.title}>Selects</h2>

          <SelectField label="Select" placeholder="Choose an option" description="A short description">
            <option value="one">Option one</option>
            <option value="two">Option two</option>
          </SelectField>
          <SelectField label="Select with error" placeholder="Choose an option" error="Something needs fixing">
            <option value="one">Option one</option>
          </SelectField>
          <Select aria-label="Disabled select" disabled>
            <option>Disabled</option>
          </Select>
        </section>

        <section className={s.section}>
          <h2 className={s.title}>Choices</h2>

          <Fieldset legend="Checkboxes">
            <CheckboxField label="Checked" defaultChecked />
            <CheckboxField label="Unchecked" />
            <CheckboxField label="Disabled" disabled />
          </Fieldset>

          <Fieldset legend="Radios" description="A short description" error="Something needs fixing">
            <RadioField label="Radio one" name="theme-radio" value="one" defaultChecked />
            <RadioField label="Radio two" name="theme-radio" value="two" />
            <RadioField label="Disabled" name="theme-radio" value="disabled" disabled />
          </Fieldset>
        </section>

        <section className={s.section}>
          <h2 className={s.title}>On primary</h2>

          <div className={s.primaryPanel}>
            <div className={s.row}>
              <Button variant="on-primary">On primary</Button>
              <Button variant="on-primary" disabled>
                Disabled
              </Button>
              <Button variant="on-primary-outline">On primary outline</Button>
              <Button variant="on-primary-outline" disabled>
                Disabled
              </Button>
            </div>

            <div className={s.row}>
              <Checkbox variant="on-primary" aria-label="On primary checked" defaultChecked />
              <Checkbox variant="on-primary" aria-label="On primary unchecked" />
              <Radio variant="on-primary" name="theme-radio-on-primary" aria-label="On primary one" defaultChecked />
              <Radio variant="on-primary" name="theme-radio-on-primary" aria-label="On primary two" />
            </div>

            <TextInput variant="on-primary" aria-label="On primary text input" placeholder="Text input" />
            <TextArea variant="on-primary" aria-label="On primary text area" placeholder="Text area" />
            <Select variant="on-primary" aria-label="On primary select">
              <option>Select</option>
              <option>Another option</option>
            </Select>
          </div>
        </section>
      </div>
    </>
  )
}
