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
import List from "@components/elements/List"
import Radio from "@components/elements/Radio"
import Select from "@components/elements/Select"
import Table from "@components/elements/Table"
import TextArea from "@components/elements/TextArea"
import TextInput from "@components/elements/TextInput"
import fullName from "@lib/Name/fullName"

import s from "./Theme.module.css"

// Temporary: scratch space for testing component theming
export default function Theme() {
  return (
    <>
      <title>{`Theme | ${fullName}`}</title>
      <section className={s.themeSection}>
        <div className={s.content}>
          <h1>Heading 1</h1>
          <h2>Heading 2</h2>
          <h3>Heading 3</h3>
          <h4>Heading 4</h4>
          <h5>Heading 5</h5>
          <h6>Heading 6</h6>

          <hr />

          <p>
            Paragraph with <a href="#theme">a link</a>, <strong>strong</strong>, <em>emphasis</em>,{" "}
            <small>small</small>, <mark>mark</mark>, <del>deleted</del>, <ins>inserted</ins>,{" "}
            <abbr title="Abbreviation">abbr</abbr>, H<sub>2</sub>O, x<sup>2</sup>, <code>inline code</code> and{" "}
            <kbd>Ctrl</kbd>.
          </p>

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

          <Fieldset legend="Form elements">
            <TextInputField
              label="Text input"
              placeholder="Placeholder"
              description="A short description"
              maxLength={50}
            />
            <TextInputField label="Text input with error" type="email" error="Something needs fixing" />
            <TextInput aria-label="Disabled text input" defaultValue="Disabled" disabled />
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
            <TextAreaField
              label="Textarea"
              placeholder="Type to watch it grow"
              description="A short description"
              maxLength={500}
            />
            <TextAreaField label="Textarea with error" error="Something needs fixing" />
            <TextArea aria-label="Disabled text area" defaultValue="Disabled" disabled />

            <CheckboxField label="Checkbox" defaultChecked />
            <Fieldset legend="Pick one" description="A short description" error="Something needs fixing">
              <RadioField label="Radio one" name="theme-radio" value="one" defaultChecked />
              <RadioField label="Radio two" name="theme-radio" value="two" />
            </Fieldset>
          </Fieldset>

          <h2>Button Component</h2>

          <div className={s.buttons}>
            <Button>Primary</Button>
            <Button disabled>Disabled</Button>
            <Button className={s.pill}>Class override</Button>
          </div>

          <div className={`${s.buttons} ${s.primaryPanel}`}>
            <Button variant="on-primary">On primary</Button>
            <Button variant="on-primary" disabled>
              Disabled
            </Button>
            <Radio variant="on-primary" name="theme-radio-on-primary" aria-label="On primary one" defaultChecked />
            <Radio variant="on-primary" name="theme-radio-on-primary" aria-label="On primary two" />
            <Checkbox variant="on-primary" aria-label="On primary checked" defaultChecked />
            <Checkbox variant="on-primary" aria-label="On primary unchecked" />
            <TextInput variant="on-primary" aria-label="On primary text input" placeholder="On primary" />
            <TextArea variant="on-primary" aria-label="On primary text area" placeholder="On primary" />
            <Select variant="on-primary" aria-label="On primary select">
              <option>On primary</option>
              <option>Another option</option>
            </Select>
          </div>

        </div>
      </section>
    </>
  )
}
