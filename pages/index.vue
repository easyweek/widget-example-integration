<template>
    <div>
        <h1 class="uk-heading-small">EasyWeek Widget Examples</h1>
        <p class="uk-text-lead">
            Every way to add EasyWeek online booking to a website, each with a
            live demo and the code to copy: a floating Book now button, your own
            buttons and links, a booking form inside a page and a full booking
            page.
        </p>
        <p>
            Every option, method and link format:
            <a
                href="https://support.easyweek.io/hc/en-us/articles/19318693889076"
                >Booking widget for developers</a
            >. Source code and the README:
            <a href="https://github.com/easyweek/widget-example-integration"
                >GitHub</a
            >.
        </p>
        <h2 class="uk-heading-divider">Widget Button</h2>
        <div class="uk-child-width-1-4@m uk-grid-small uk-grid-match" uk-grid>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Default view</h3>
                    <img src="~/assets/img/base.png" width="240" alt="Floating Book now button with a label" />

                    <p class="uk-align-center">
                        <NLink to="/base">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Icon without text</h3>
                    <img src="~/assets/img/no-text.png" width="240" alt="Round booking icon without a label" />
                    <p>
                        <NLink to="/no-text">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Custom style</h3>
                    <img src="~/assets/img/custom-icon.png" width="240" alt="Booking button in custom colours" />
                    <p>
                        <NLink to="/custom-icon">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Change position</h3>
                    <img src="~/assets/img/left.png" width="240" alt="Booking button in the left corner" />
                    <p>
                        <NLink to="/left">show code</NLink>
                    </p>
                </div>
            </div>
        </div>
        <h2 class="uk-heading-divider">Custom trigger</h2>
        <div class="uk-child-width-1-4@m uk-grid-small uk-grid-match" uk-grid>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Button & Icon</h3>
                    <img src="~/assets/img/trigger.png" width="240" alt="Own button and the floating booking button" />
                    <p>
                        <NLink to="/trigger">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Hide icon & Use Button</h3>
                    <img src="~/assets/img/no-button.png" width="240" alt="Own booking button without the floating one" />
                    <p>
                        <NLink to="/no-button">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Use multiple buttons for each service</h3>
                    <img src="~/assets/img/multi-buttons.png" width="240" alt="A booking button next to every service" />
                    <p>
                        <NLink to="/multi-buttons">show code</NLink>
                    </p>
                </div>
            </div>
        </div>
        <h2 class="uk-heading-divider">On-page Integration</h2>
        <div class="uk-child-width-1-4@m uk-grid-small uk-grid-match" uk-grid>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Built in</h3>
                    <img src="~/assets/img/built-in.png" width="240" alt="Booking form embedded in a page" />
                    <p>
                        <NLink to="/built-in">show code</NLink>
                    </p>
                </div>
            </div>
            <div>
                <div class="uk-card uk-card-default uk-card-body">
                    <h3 class="uk-card-title">Full Page</h3>
                    <img src="~/assets/img/fullpage.png" width="240" alt="Full booking page" />
                    <p>
                        <NLink to="/fullpage">show code</NLink>
                    </p>
                </div>
            </div>
        </div>
        <h2 class="uk-heading-divider">More ways to add booking</h2>
        <ul class="uk-list uk-list-bullet">
            <li>
                <a href="https://github.com/easyweek/booking-widget-react"
                    >React and Next.js components</a
                >
            </li>
            <li>
                <a href="https://github.com/easyweek/wordpress-booking-plugin"
                    >WordPress plugin: shortcode and floating button</a
                >
            </li>
            <li>
                <a href="https://github.com/easyweek/agent-skills"
                    >Agent Skills for Claude Code, Cursor and Codex</a
                >
            </li>
            <li>
                <a href="https://github.com/easyweek/easyweek-mcp"
                    >EasyWeek MCP server for Claude, ChatGPT and Cursor</a
                >
            </li>
        </ul>
    </div>
</template>

<script>
export default {
    name: 'IndexPage'
}
</script>
